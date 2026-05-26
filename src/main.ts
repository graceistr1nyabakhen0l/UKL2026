import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { ValidationPipe } from '@nestjs/common';
import * as express from 'express'; // 👈 1. Pastikan import express ini ada di paling atas

async function bootstrap() {
  // Membuat aplikasi NestJS berbasis Express untuk melayani file statis HTML
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // 🔴 2. TARUH DI SINI (Sebelum global pipes & static assets)
  // Mengizinkan body request menampung data besar (seperti Base64 gambar obat) hingga 10MB
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ limit: '10mb', extended: true }));

  // 🌟 MENGAKTIFKAN VALIDATION PIPE: Otomatis mengubah string form menjadi tipe number/boolean sesuai DTO
  app.useGlobalPipes(new ValidationPipe({
    transform: true,
    whitelist: true,
  }));

  // 🌟 MENGAKTIFKAN CORS: Menghilangkan error 'Block by CORS Policy' di browser frontend
  app.enableCors();

  // 📁 SERVING STATIC FILES: Menghubungkan folder 'public' agar file admin.html & pasien.html bisa diakses browser
  app.useStaticAssets(join(__dirname, '..', 'public'));

  // --- CONFIG SWAGGER (Dokumentasi API) ---
  const config = new DocumentBuilder()
    .setTitle('API E-Health Rumah Sakit - UKL 2026')
    .setDescription('Dokumentasi lengkap API untuk keperluan Uji Kenaikan Level (UKL)')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  // Menjalankan server backend di Port 3000
  await app.listen(3000);

  console.log('\n================================================================');
  console.log('🚀 Aplikasi Backend NestJS berhasil berjalan!');
  console.log('💻 Akses Frontend Admin : http://localhost:3000/admin.html');
  console.log('💻 Akses Frontend Pasien: http://localhost:3000/pasien.html');
  console.log('📄 Dokumentasi Swagger  : http://localhost:3000/api-docs');
  console.log('================================================================\n');
}
bootstrap();