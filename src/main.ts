import 'reflect-metadata';
import {
  INestApplication,
  UnprocessableEntityException,
  ValidationPipe,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  app.enableShutdownHooks();
  enableCorsForConfiguredOrigins(app, config);
  useRequestValidation(app);

  const port = Number(config.get('PORT', 3000));
  await app.listen(port, '0.0.0.0');
}

function enableCorsForConfiguredOrigins(
  app: INestApplication,
  config: ConfigService,
): void {
  const configuredOrigins = config.get<string>('CORS_ORIGINS') || '';
  const allowedOrigins = configuredOrigins
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  if (allowedOrigins.length > 0) {
    app.enableCors({ origin: allowedOrigins });
  }
}

function useRequestValidation(app: INestApplication): void {
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      exceptionFactory: (validationErrors) => {
        const fieldErrors = Object.fromEntries(
          validationErrors.map((error) => [
            error.property,
            Object.values(error.constraints || {}),
          ]),
        );
        const firstError = Object.values(fieldErrors).flat()[0];

        return new UnprocessableEntityException({
          message: firstError || 'Data tidak valid.',
          errors: fieldErrors,
        });
      },
    }),
  );
}

bootstrap().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error('Startup failed:', message);
  process.exit(1);
});
