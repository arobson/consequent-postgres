# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [2.1.1](https://github.com/arobson/consequent-postgres/compare/v2.1.0...v2.1.1) (2026-12-17)


### Bug Fixes

* release a failed client to the pool with its error ([#28](https://github.com/arobson/consequent-postgres/issues/28)) ([12a48b8](https://github.com/arobson/consequent-postgres/commit/12a48b8448812005c41f9a534de05db51587024b))

## [2.1.0](https://github.com/arobson/consequent-postgres/compare/v2.0.7...v2.1.0) (2026-12-02)


### Features

* accept a caller-owned pg pool, and handle idle connection errors on the built-in one ([6d9fa00](https://github.com/arobson/consequent-postgres/commit/6d9fa0077485bbf83075fc36788967dc7e2e1c6f))
* introduces caller-owned connection pooling ([684a691](https://github.com/arobson/consequent-postgres/commit/684a6914fe836c88e1e8a9362f917eae66e2a7cb))

## [2.0.7](https://github.com/arobson/consequent-postgres/compare/v2.0.6...v2.0.7) (2026-08-19)


### Bug Fixes

* recognize 40001 as a concurrent-create race too ([ef05dac](https://github.com/arobson/consequent-postgres/commit/ef05dacfb1bf5b8a5e22177f02cd104488078503))

## [2.0.6](https://github.com/arobson/consequent-postgres/compare/v2.0.5...v2.0.6) (2026-08-14)


### Bug Fixes

* **ci:** bump bootstrap-sha past a commit release-please cannot parse ([5da458d](https://github.com/arobson/consequent-postgres/commit/5da458dc2af2121c99cfe208519415bd747eb4fa))

## [2.0.5](https://github.com/arobson/consequent-postgres/compare/v2.0.4...v2.0.5) (2026-08-14)


### Bug Fixes

* **ci:** bootstrap release-please from current HEAD ([a3ada14](https://github.com/arobson/consequent-postgres/commit/a3ada1458a10c9497ca6454f7dfb0bb27280bf10))
* **ci:** match release-please tags to publish.yml's trigger pattern ([ae9e39e](https://github.com/arobson/consequent-postgres/commit/ae9e39e90adae0146ac87c97a0ed3f3d382d2401))

### [1.3.1](https://github.com/arobson/consequent-postgres/compare/v1.2.0...v1.3.1) (2022-04-07)


### Bug Fixes

* bump fauxdash version ([ce877be](https://github.com/arobson/consequent-postgres/commit/ce877be0aa16ad8538783277391071d0c5792ce9))
* fix issue causing the wrong return from getEventsFor and getEventsSince ([2a931e8](https://github.com/arobson/consequent-postgres/commit/2a931e8d1db93021c4c97b1e8a14f0f0b09c78bb))

## [1.3.0](https://github.com/arobson/consequent-postgres/compare/v1.0.2...v1.3.0) (2022-03-31)


### Features

* change connection method to use a connection string ([2d6aa73](https://github.com/arobson/consequent-postgres/commit/2d6aa739da09adb9621a446e1460a036b51b2879))


### Bug Fixes

* bump fauxdash version ([ce877be](https://github.com/arobson/consequent-postgres/commit/ce877be0aa16ad8538783277391071d0c5792ce9))
* switch dev sql instance port and avoid throwing errors on missing rows ([15b446b](https://github.com/arobson/consequent-postgres/commit/15b446b8dd78a9d491c4e47f12f222725354fdc3))

## 1.2.0 (2022-03-28)


### Features

* change connection method to use a connection string ([2d6aa73](https://github.com/arobson/consequent-postgres/commit/2d6aa739da09adb9621a446e1460a036b51b2879))


### Bug Fixes

* correcting sql and postgres start script ([3ee41ee](https://github.com/arobson/consequent-postgres/commit/3ee41ee9c6db5afbe7886d4ca3979b627ab3d94e))
* switch dev sql instance port and avoid throwing errors on missing rows ([15b446b](https://github.com/arobson/consequent-postgres/commit/15b446b8dd78a9d491c4e47f12f222725354fdc3))

## 1.1.0 (2022-03-26)

### Features

* change connection method to use a connection string ([5a4274f](https://github.com/arobson/consequent-postgres/commit/5a4274fe5301ce3af739bd034a8daeb4ad7636e0))

### [1.0.2](https://github.com/arobson/consequent-postgres/compare/v1.0.1...v1.0.2) (2022-03-26)

### Bug Fixes

* correcting sql and postgres start script ([3ee41ee](https://github.com/arobson/consequent-postgres/commit/3ee41ee9c6db5afbe7886d4ca3979b627ab3d94e))

### 1.0.1 (2022-03-26)
