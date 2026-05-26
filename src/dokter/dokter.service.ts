import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DoctorService {
    constructor(private prisma: PrismaService) { }

    async create(body: any) {
        return this.prisma.doctor.create({ data: { ...body, price: Number(body.price) } });
    }

    async findAll(search?: string) {
        if (search) {
            return this.prisma.doctor.findMany({
                where: { OR: [{ name: { contains: search } }, { specialization: { contains: search } }] }
            });
        }
        return this.prisma.doctor.findMany();
    }

    async findOne(id: number) {
        const d = await this.prisma.doctor.findUnique({ where: { id: Number(id) } });
        if (!d) throw new NotFoundException('Dokter tidak ditemukan');
        return d;
    }

    async update(id: number, body: any) {
        return this.prisma.doctor.update({
            where: { id: Number(id) },
            data: { ...body, price: body.price ? Number(body.price) : undefined }
        });
    }

    async remove(id: number) {
        await this.prisma.doctor.delete({ where: { id: Number(id) } });
        return { message: 'Dokter berhasil dihapus' };
    }
}