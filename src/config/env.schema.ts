import { z } from 'zod';

// Every environment variable the app reads, checked once at startup.
// If one is missing or malformed, the app refuses to start.
export const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),

  // Environment variables are always strings; coerce turns "3000" into 3000.
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),

  // postgres://user:password@host:port/database
  DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }),

  // Log every SQL query TypeORM runs. Off by default: query logs include
  // parameter values, which may be personal data.
  DB_LOGGING: z.stringbool().default(false),

  // redis://host:port, or rediss:// for TLS
  REDIS_URL: z.url({ protocol: /^rediss?$/ }),
});

// The type of the validated config, inferred from the schema,
// so the schema and the type can never drift apart.
export type Env = z.infer<typeof envSchema>;
