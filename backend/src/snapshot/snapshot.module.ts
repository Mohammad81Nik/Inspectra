import { Module } from '@nestjs/common';
import { SnapshotController } from './snapshot.controller';
import { SnapshotService } from './snapshot.service';
import { DatabaseModule } from 'src/infrastructure/database/database.module';

@Module({
  controllers: [SnapshotController],
  providers: [SnapshotService],
  imports: [DatabaseModule],
})
export class SnapshotModule {}
