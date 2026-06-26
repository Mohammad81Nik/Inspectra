import { Module } from '@nestjs/common';
import { typeormProvider } from './providers/database.provider';
import { logProvider } from './providers/log.provider';
import { snapshotProvider } from './providers/snapshot.provider';

@Module({
  providers: [...typeormProvider, ...logProvider, ...snapshotProvider],
  exports: [...typeormProvider, ...logProvider, ...snapshotProvider],
})
export class DatabaseModule {}
