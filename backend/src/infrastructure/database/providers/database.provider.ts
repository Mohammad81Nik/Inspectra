import { Provider } from '@nestjs/common';
import { Injectables } from 'src/constants/enums';
import env from 'src/infrastructure/env';
import { DataSource } from 'typeorm';
import { Log } from '../entities/log.entity';

export const typeormProvider: Provider[] = [
  {
    provide: Injectables.DATA_SOURCE,
    async useFactory() {
      const dataSource = new DataSource({
        type: env.DATABASE_TYPE,
        host: env.DATABASE_HOST,
        port: env.DATABASE_PORT,
        username: env.DATABASE_USERNAME,
        password: env.DATABASE_PASSWORD,
        database: env.DATABASE_NAME,
        entities: [Log],
        synchronize: env.NODE_ENV === 'development',
      });

      return dataSource.initialize();
    },
  },
];
