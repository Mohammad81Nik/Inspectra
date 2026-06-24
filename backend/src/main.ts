import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import env from './infrastructure/env';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(env.BACKEND_PORT ?? 3000);
}
bootstrap();
