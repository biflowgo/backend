import type { PostgresConnectionOptions } from 'typeorm/driver/postgres/PostgresConnectionOptions';

// A function, so process.env is read after .env has been loaded.
export const typeOrmOptions = (): PostgresConnectionOptions => ({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  // In production the schema only changes through migrations.
  synchronize: process.env.NODE_ENV !== 'production',
});
