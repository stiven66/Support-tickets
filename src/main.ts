import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { TransformInterceptor } from './common/transform.interceptor';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { DataSource } from 'typeorm';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Pipes globales
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
  );

  // Interceptor global
  app.useGlobalInterceptors(new TransformInterceptor());

  const config = new DocumentBuilder()
    .setTitle('Support Tickets API')
    .setDescription(
      'API para gestión de usuarios, técnicos, clientes, categorías y tickets',
    )
    .setVersion('1.0')
    .addBearerAuth() // habilita JWT en Swagger
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(process.env.PORT ?? 3000);

  // Verificar conexión a la base de datos
  const dataSource = app.get(DataSource);
  if (dataSource.isInitialized) {
    console.log('✅ Conectado a la base de datos PostgreSQL');
  } else {
    console.log('❌ No se pudo conectar a la base de datos');
  }

  console.log(`🚀 Aplicación corriendo en: http://localhost:3000`);
}

void bootstrap();
