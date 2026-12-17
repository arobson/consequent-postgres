import { Pool } from 'pg'
import Cursor from 'pg-cursor'
import { actorStore } from './actors.js'
import { eventStore } from './events.js'
import { searchAdapter } from './search.js'
import { createLogger } from './logger.js'
import type { Config, ConsequentPostgres, OnClient } from './types.js'

const log = createLogger('consequent-postgres')

// A pool given in `config.pool` is the caller's: its listeners and options
// are theirs, and `close()` leaves it open. Without one, the pool built here
// gets an 'error' listener, since pg-pool re-emits a dropped idle client's
// error on the pool and, unheard, Node exits on `Unhandled 'error' event`.
function ownPool(connectionString: string): Pool {
  const pool = new Pool({ connectionString })
  pool.on('error', err => log.warn(`idle postgres connection lost: ${err.message}`))
  return pool
}

export function initialize(config: Config): ConsequentPostgres {
  const owned = !config.pool
  const pool = config.pool ?? ownPool(config.connectionString || 'postgresql://consequent:pgadmin@localhost:5432')

  // A client whose operation failed goes back with its error, so pg-pool
  // destroys it rather than pooling a connection Postgres may have dropped.
  const onClient: OnClient = async function onClient(op) {
    const client = await pool.connect()
    return op(client)
      .then(
        x => {
          client.release()
          return x
        }
      )
      .catch(
        err => {
          client.release(err instanceof Error ? err : new Error(String(err)))
          throw err
        }
      )
  }

  return {
    actor: {
      create: (type: string) => actorStore(onClient, type)
    },
    event: {
      create: (type: string) => eventStore(onClient, pool, Cursor, type)
    },
    search: {
      create: (type: string) => searchAdapter(onClient, type)
    },
    client: onClient,
    close: () => (owned ? pool.end() : Promise.resolve())
  }
}

// Export as default for backward compatibility
export default initialize

// Re-export types for consumers
export type {
  Config,
  Actor,
  Event,
  EventStreamOptions,
  AsyncIterableResult,
  ClientOperation,
  OnClient,
  ActorStore,
  EventStore,
  SearchAdapter,
  SearchPredicate,
  SearchCriteria,
  ConsequentPostgres
} from './types.js'
