import { Module } from '@nestjs/common';
import { LogsModule } from './logs/logs.module';
import { AppController } from './app.controller';

@Module({
  imports: [LogsModule],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
