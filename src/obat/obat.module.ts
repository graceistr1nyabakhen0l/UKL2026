import { Module } from '@nestjs/common';
import { ObatService } from './obat.service';
import { ObatController } from './obat.controller';
import { PrismaModule } from '../prisma/prisma.module'; // Tambahkan import ini

@Module({
  imports: [PrismaModule], // Daftarkan PrismaModule di sini
  controllers: [ObatController],
  providers: [ObatService],
})
export class ObatModule { }