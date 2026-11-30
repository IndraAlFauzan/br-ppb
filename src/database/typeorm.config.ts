import { DataSourceOptions } from 'typeorm';
import { Product } from '../products/product.entity';
import { InitialSchema1760000000000 } from './migrations/1760000000000-initial-schema';

export function databaseOptions(
  env: NodeJS.ProcessEnv = process.env,
): DataSourceOptions {
  const databasePort = Number(env.DB_PORT || 3306);
  const allowPublicKeyRetrieval =
    env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL === 'true';

  return {
    type: 'mysql',
    connectorPackage: 'mysql2',
    host: env.DB_HOST || '127.0.0.1',
    port: databasePort,
    username: env.DB_USERNAME || 'root',
    password: env.DB_PASSWORD || '',
    database: env.DB_DATABASE || 'ecommerce',
    charset: 'utf8mb4',
    timezone: 'Z',
    supportBigNumbers: true,
    bigNumberStrings: true,
    poolSize: 10,
    extra: allowPublicKeyRetrieval
      ? { allowPublicKeyRetrieval: true }
      : undefined,
    entities: [Product],
    migrations: [InitialSchema1760000000000],
    migrationsTableName: 'typeorm_migrations',
    synchronize: false,
    migrationsRun: false,
  };
}
