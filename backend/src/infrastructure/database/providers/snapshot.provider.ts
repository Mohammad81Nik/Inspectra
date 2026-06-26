import { Provider } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Snapshot } from '../entities/snapshot.entity';
import { Injectables } from 'src/constants/enums';

export const snapshotProvider: Provider[] = [
  {
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Snapshot),
    provide: Injectables.SNAPSHOT_REPOSITORY,
    inject: [Injectables.DATA_SOURCE],
  },
];
