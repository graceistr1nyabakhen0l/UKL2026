import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MessageService {
    constructor(private prisma: PrismaService) { }

    // 1. CREATE (Kirim Pesan)
    async create(body: any) {
        return this.prisma.message.create({
            data: {
                appointmentId: Number(body.appointmentId),
                sender: body.sender,
                content: body.content
            }
        });
    }

    // 2. READ ALL
    async findAll() {
        return this.prisma.message.findMany();
    }

    // 3. READ BY APPOINTMENT ID (Riwayat chat room pasien-dokter)
    async findByAppointment(appointmentId: number) {
        return this.prisma.message.findMany({
            where: { appointmentId: Number(appointmentId) },
            orderBy: { createdAt: 'asc' }
        });
    }

    // 4. UPDATE (Koreksi atau edit isi chat/pesan)
    async update(id: number, body: any) {
        return this.prisma.message.update({
            where: { id: Number(id) },
            data: { content: body.content }
        });
    }

    // 5. DELETE (Hapus pesan tertentu)
    async remove(id: number) {
        await this.prisma.message.delete({ where: { id: Number(id) } });
        return { message: 'Pesan berhasil dihapus' };
    }
}