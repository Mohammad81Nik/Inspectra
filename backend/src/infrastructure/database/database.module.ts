import { Module } from '@nestjs/common';
import { typeormProvider } from './providers/database.provider';
import { logProvider } from './providers/log.provider';

@Module({
  providers: [...typeormProvider, ...logProvider],
  exports: [...typeormProvider, ...logProvider],
})
export class DatabaseModule {}
