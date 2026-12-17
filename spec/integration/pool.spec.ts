import { describe, it, expect, vi } from 'vitest'
import { EventEmitter } from 'node:events'
import pg from 'pg'
import { initialize } from '../../src/index.js'

// No database: no query runs, so no connection opens.
describe('initialize: the pool', () => {
  it('uses a pool the caller gives, and close() leaves it open', async () => {
    const pool = new pg.Pool({ connectionString: 'postgresql://u:p@localhost:1/db' })
    const end = vi.spyOn(pool, 'end')
    const adapter = initialize({ pool })

    await adapter.close()

    expect(end).not.toHaveBeenCalled()
    await pool.end()
  })

  it('runs operations on the pool the caller gives', async () => {
    const client = { release: vi.fn() }
    const pool = Object.assign(new EventEmitter(), { connect: vi.fn(async () => client) }) as unknown as pg.Pool
    const adapter = initialize({ pool })

    const result = await adapter.client(async c => (c === (client as unknown) ? 'given' : 'other'))

    expect(result).toBe('given')
    expect(client.release).toHaveBeenCalledOnce()
  })

  it('releases a client with no error when its operation succeeds', async () => {
    const client = { release: vi.fn() }
    const pool = Object.assign(new EventEmitter(), { connect: vi.fn(async () => client) }) as unknown as pg.Pool
    const adapter = initialize({ pool })

    await adapter.client(async () => 'ok')

    expect(client.release).toHaveBeenCalledOnce()
    expect(client.release).toHaveBeenCalledWith()
  })

  it('releases a client with its error when its operation fails, so the pool destroys it', async () => {
    const client = { release: vi.fn() }
    const pool = Object.assign(new EventEmitter(), { connect: vi.fn(async () => client) }) as unknown as pg.Pool
    const adapter = initialize({ pool })
    const failure = new Error('terminating connection due to administrator command')

    await expect(adapter.client(async () => { throw failure })).rejects.toBe(failure)

    expect(client.release).toHaveBeenCalledOnce()
    expect(client.release).toHaveBeenCalledWith(failure)
  })

  it('gives the pool it builds an error listener, so a dropped connection does not exit', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const created: pg.Pool[] = []
    const real = pg.Pool.prototype.on
    const on = vi.spyOn(pg.Pool.prototype, 'on').mockImplementation(function (this: pg.Pool, ...args: Parameters<pg.Pool['on']>) {
      created.push(this)
      return real.apply(this, args)
    })
    const adapter = initialize({ connectionString: 'postgresql://u:p@localhost:1/db' })
    on.mockRestore()

    expect(created).toHaveLength(1)
    expect(() => created[0].emit('error', new Error('Connection terminated unexpectedly'))).not.toThrow()
    expect(warn).toHaveBeenCalledOnce()
    warn.mockRestore()
    await adapter.close()
  })
})
