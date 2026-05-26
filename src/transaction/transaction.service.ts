import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TransactionService {
  constructor(private prisma: PrismaService) { }

  async findAll() {
    return this.prisma.transaction.findMany({
      include: {
        appointment: {
          include: { doctor: true, user: true }
        },
        items: {
          include: { obat: true }
        }
      },
      orderBy: { id: 'desc' }
    });
  }

  async findOne(id: number) {
    const transaction = await this.prisma.transaction.findUnique({
      where: { id },
      include: {
        appointment: {
          include: { doctor: true, user: true }
        },
        items: {
          include: { obat: true }
        }
      }
    });

    if (!transaction) {
      throw new NotFoundException(`Transaksi dengan ID #${id} tidak ditemukan`);
    }
    return transaction;
  }

  async findByAppointment(appointmentId: number) {
    const transaction = await this.prisma.transaction.findUnique({
      where: { appointmentId },
      include: {
        items: {
          include: { obat: true }
        }
      }
    });

    if (!transaction) {
      throw new NotFoundException(`Transaksi untuk Janji Temu #${appointmentId} belum dibuat.`);
    }
    return transaction;
  }

  async updateStatusBayar(appointmentId: number, statusBayar: 'PENDING' | 'PAID') {
    const transaction = await this.prisma.transaction.findUnique({
      where: { appointmentId }
    });

    if (!transaction) {
      throw new NotFoundException('Nota transaksi tidak ditemukan.');
    }

    return this.prisma.transaction.update({
      where: { appointmentId },
      data: {
        status: statusBayar,
        paymentMethod: 'QRIS'
      },
      include: {
        items: { include: { obat: true } }
      }
    });
  }
}