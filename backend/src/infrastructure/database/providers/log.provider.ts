import { Provider } from '@nestjs/common';
import { Injectables } from 'src/constants/enums';
import { DataSource } from 'typeorm';
import { Log } from '../entities/log.entity';

export const logProvider: Provider[] = [
  {
    provide: Injectables.LOG_REPOSITORY,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Log),
    inject: [Injectables.DATA_SOURCE],
  },
];
