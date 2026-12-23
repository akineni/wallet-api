import { envSchema } from './env.schema.js';

const valid = {
  DATABASE_URL: 'postgres://wallet:secret@localhost:5432/wallet',
  REDIS_URL: 'redis://localhost:6379',
};

describe('envSchema', () => {
  it('accepts a minimal valid environment and applies defaults', () => {
    const env = envSchema.parse(valid);

    expect(env.NODE_ENV).toBe('development');
    expect(env.PORT).toBe(3000);
  });

  it('turns PORT from a string into a number', () => {
    const env = envSchema.parse({ ...valid, PORT: '8080' });

    expect(env.PORT).toBe(8080);
  });

  it('rejects a missing DATABASE_URL', () => {
    const { DATABASE_URL: _omitted, ...withoutDb } = valid;

    expect(envSchema.safeParse(withoutDb).success).toBe(false);
  });

  it('rejects a DATABASE_URL that is not a postgres URL', () => {
    const result = envSchema.safeParse({
      ...valid,
      DATABASE_URL: 'mysql://root@localhost:3306/wallet',
    });

    expect(result.success).toBe(false);
  });

  it('rejects a PORT that is not a number', () => {
    expect(envSchema.safeParse({ ...valid, PORT: 'abc' }).success).toBe(false);
  });

  it('reads DB_LOGGING as a boolean, defaulting to false', () => {
    expect(envSchema.parse(valid).DB_LOGGING).toBe(false);
    expect(envSchema.parse({ ...valid, DB_LOGGING: 'true' }).DB_LOGGING).toBe(
      true,
    );
    expect(
      envSchema.safeParse({ ...valid, DB_LOGGING: 'yes please' }).success,
    ).toBe(false);
  });

  it('rejects an unknown NODE_ENV', () => {
    expect(envSchema.safeParse({ ...valid, NODE_ENV: 'staging' }).success).toBe(
      false,
    );
  });
});
