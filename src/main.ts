import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  // ✅ CORS Enable - Frontend connect panna
  app.enableCors({
    origin: '*',  // Testing-ku. Production-la frontend URL mattum vechunga
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  });
   // DTO Validation enable panrom
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }));
  
  const port = process.env.PORT || 3000;
  await app.listen(port, '0.0.0.0');
  console.log(`Application is running on: http://0.0.0.0:${port}`);
  // await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
