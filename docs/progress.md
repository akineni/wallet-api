# Progress

The running log for this project, so any session can pick up where the last one stopped.

## Environment

- Ubuntu 24.04, Node 26 (via nvm, pinned in `.nvmrc`), npm 11
- NestJS 12, TypeScript 6 (strict), ESM, Vitest, oxlint
- PostgreSQL 18, installed natively from apt.postgresql.org, port 5432
- Redis 8, snap package, `127.0.0.1:6379`
- Docker: not installed, postponed to Module 12

## Decisions

- Validation with Zod through Nest's `StandardSchemaValidationPipe`, not class-validator.
- Postgres and Redis run natively, not in Docker, for now.
- Hand-build the fintech core (ledger, locking, idempotency, webhook verification); use Nest's first-party packages for plumbing (config, health, rate limiting, queues).

## Module 0: Foundation

- [x] Step 1: tour of the generated project, pin Node 26
- [x] Step 2: Postgres role `wallet` (LOGIN, CREATEDB, not superuser) owning databases `wallet` and `wallet_test`; connect with `psql -h localhost -U wallet -d wallet` (TCP + password; the socket uses peer auth and refuses)
- [x] Step 3: validated config with `@nestjs/config` + Zod (`src/config/env.schema.ts`), `.env.example`; the app refuses to start without `DATABASE_URL` and `REDIS_URL`
- [x] Step 4: TypeORM 1.x connection via `TypeOrmModule.forRootAsync` in `src/app.module.ts` (`synchronize: false`, `autoLoadEntities`, `DB_LOGGING` off by default); `bigint` left as strings (default) until the Module 2 money decision
- [ ] Step 5: migration scripts, database reset script, `psql` tour
- [ ] Step 6: global validation and one error format
- [ ] Step 7: `/health` and `/ready` with `@nestjs/terminus`

## Open decisions

- Monitoring: Sentry or NestJS Observe (Module 12)
- Free hosting that needs no card (check before Module 12)

## Next

Step 5 of Module 0: migration scripts.

Known gap: the e2e test boots `AppModule`, so it needs a `.env` and a reachable Postgres. Give tests their own config (`wallet_test`) when tests first touch the database.
