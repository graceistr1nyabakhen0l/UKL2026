import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateObatDto } from './dto/create-obat.dto';
import { UpdateObatDto } from './dto/update-obat.dto';

@Injectable()
export class ObatService {
  constructor(private prisma: PrismaService) { }

  async create(createObatDto: CreateObatDto) {
    return this.prisma.obat.create({
      data: {
        name: createObatDto.name,
        type: createObatDto.type,
        price: Number(createObatDto.price), // Paksa ke number agar aman di DB
        stock: Number(createObatDto.stock), // Paksa ke number agar aman di DB
        image: createObatDto.image,         // Menyimpan string Base64 gambar dari frontend
      },
    });
  }

  async findAll() {
    return this.prisma.obat.findMany();
  }

  async findOne(id: number) {
    const obat = await this.prisma.obat.findUnique({ where: { id } });
    if (!obat) {
      throw new NotFoundException(`Obat dengan ID #${id} tidak ditemukan`);
    }
    return obat;
  }

  async update(id: number, updateObatDto: UpdateObatDto) {
    await this.findOne(id);
    return this.prisma.obat.update({
      where: { id: Number(id) },
      data: {
        name: updateObatDto.name,
        type: updateObatDto.type,
        price: updateObatDto.price ? Number(updateObatDto.price) : undefined,
        stock: updateObatDto.stock ? Number(updateObatDto.stock) : undefined,
        image: updateObatDto.image, // Memperbarui string Base64 gambar saat proses edit
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.obat.delete({ where: { id } });
  }
}