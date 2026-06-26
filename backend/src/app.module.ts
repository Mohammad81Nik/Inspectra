import { Module } from '@nestjs/common';
import { LogsModule } from './logs/logs.module';
import { SnapshotModule } from './snapshot/snapshot.module';
import { AppController } from './app.controller';

@Module({
  imports: [LogsModule, SnapshotModule],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
