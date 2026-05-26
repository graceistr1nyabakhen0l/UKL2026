import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { AppointmentModule } from './appointment/appointment.module';
import { AuthModule } from './auth/auth.module';
import { DokterModule } from './dokter/dokter.module';
import { MessageModule } from './message/message.module';
import { PrismaModule } from './prisma/prisma.module';
import { TransactionModule } from './transaction/transaction.module';
import { ObatModule } from './obat/obat.module'; // 1. Berhasil mengimport modul obat baru

@Module({
  imports: [
    // 🌟 KUNCI UTAMA: Melayani folder 'public' agar halaman admin.html bisa diakses
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
    }),
    AuthModule,
    DokterModule,
    AppointmentModule,
    MessageModule,
    PrismaModule,
    TransactionModule,
    ObatModule, // 2. Berhasil mendaftarkan modul obat ke sistem NestJS
  ],
})
export class AppModule { }