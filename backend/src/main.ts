import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import env from './infrastructure/env';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: '*',
  });
  await app.listen(env.BACKEND_PORT ?? 3000, "0.0.0.0");
}
bootstrap();
