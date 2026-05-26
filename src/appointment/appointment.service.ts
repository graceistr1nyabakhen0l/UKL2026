import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AppointmentService {
    constructor(private prisma: PrismaService) { }

    async create(body: any) {
        if (!body.userId || !body.doctorId || !body.date) {
            throw new BadRequestException('Field userId, doctorId, dan date wajib diisi.');
        }

        return this.prisma.appointment.create({
            data: {
                userId: Number(body.userId),
                doctorId: Number(body.doctorId),
                complaint: body.complaint || '',
                date: new Date(body.date),
                status: 'MENUNGGU_KONFIRMASI',
            },
            include: { doctor: true, user: true },
        });
    }

    async findAll() {
        return this.prisma.appointment.findMany({
            include: {
                user: true,
                doctor: true,
                transaction: {
                    include: {
                        items: { include: { obat: true } }
                    }
                }
            },
            orderBy: { id: 'desc' },
        });
    }

    async findByPatient(userId: number) {
        return this.prisma.appointment.findMany({
            where: { userId },
            include: {
                doctor: true,
                transaction: {
                    include: {
                        items: { include: { obat: true } }
                    }
                }
            },
            orderBy: { id: 'desc' },
        });
    }

    async findOne(id: number) {
        const appointment = await this.prisma.appointment.findUnique({
            where: { id },
            include: { user: true, doctor: true, transaction: true },
        });
        if (!appointment) throw new NotFoundException(`Antrean #${id} tidak ditemukan`);
        return appointment;
    }

    async updateStatus(id: number, status: string) {
        // MEMPERBAIKI BUG: Menambahkan 'BATAL' ke dalam whitelist status yang diizinkan backend
        const validStatuses = ['MENUNGGU_KONFIRMASI', 'DISETUJUI', 'DITOLAK', 'SELESAI_KONSULTASI', 'SELESAI', 'BATAL', 'MENUNGGU_PILIHAN_OBAT'];

        if (!validStatuses.includes(status)) {
            throw new BadRequestException(`Status [${status}] tidak valid.`);
        }

        return this.prisma.appointment.update({
            where: { id },
            data: { status: status as any },
        });
    }

    async inputObat(id: number, body: { items: { obatId: number; quantity: number }[] }) {
        const appointment = await this.prisma.appointment.findUnique({
            where: { id },
            include: { doctor: true, user: true },
        });

        if (!appointment) throw new NotFoundException('Data janji temu tidak ditemukan.');
        if (!body.items || body.items.length === 0) throw new BadRequestException('Daftar item obat kosong.');

        let totalHargaObat = 0;
        const itemsToCreate: { obatId: number; quantity: number; priceAtBuy: number }[] = [];

        for (const item of body.items) {
            const obat = await this.prisma.obat.findUnique({ where: { id: Number(item.obatId) } });
            if (!obat) throw new NotFoundException(`Obat dengan ID ${item.obatId} tidak ada di inventori.`);
            if (obat.stock < item.quantity) {
                throw new BadRequestException(`Stok obat [${obat.name}] tidak mencukupi. Sisa: ${obat.stock}`);
            }

            totalHargaObat += obat.price * item.quantity;
            itemsToCreate.push({
                obatId: obat.id,
                quantity: Number(item.quantity),
                priceAtBuy: obat.price,
            });

            await this.prisma.obat.update({
                where: { id: obat.id },
                data: { stock: obat.stock - item.quantity },
            });
        }

        const totalTagihanAkhir = appointment.doctor.price + totalHargaObat;

        const transaksi = await this.prisma.transaction.create({
            data: {
                appointmentId: appointment.id,
                patientName: appointment.user.name,
                doctorId: appointment.doctorId,
                doctorFee: appointment.doctor.price,
                totalAmount: totalTagihanAkhir,
                status: 'PENDING',
                paymentMethod: 'CASH',
                items: {
                    create: itemsToCreate,
                },
            },
            include: { items: true },
        });

        await this.prisma.appointment.update({
            where: { id },
            data: { status: 'SELESAI_KONSULTASI' },
        });

        return transaksi;
    }

    async bayar(id: number) {
        const transaction = await this.prisma.transaction.findUnique({
            where: { appointmentId: id },
        });

        if (!transaction) throw new NotFoundException('Nota tagihan belum dirilis oleh kasir.');

        await this.prisma.transaction.update({
            where: { appointmentId: id },
            data: { status: 'PAID', paymentMethod: 'QRIS' },
        });

        return this.prisma.appointment.update({
            where: { id },
            data: { status: 'SELESAI' },
        });
    }
}