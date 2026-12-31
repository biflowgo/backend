import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { DataSource } from 'typeorm';
import { typeOrmOptions } from './typeorm.options';

// Used only by the TypeORM CLI, always from dist (see the migration:* scripts).
if (existsSync('.env')) {
  process.loadEnvFile('.env');
}

export default new DataSource({
  ...typeOrmOptions(),
  synchronize: false,
  entities: [join(__dirname, '..', '**', '*.orm-entity.js')],
  migrations: [join(__dirname, 'migrations', '*.js')],
});
