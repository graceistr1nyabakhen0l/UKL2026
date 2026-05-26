import { Controller, Get, Param, Patch, Body } from '@nestjs/common';
import { TransactionService } from './transaction.service';

@Controller('transaction')
export class TransactionController {
  constructor(private readonly transactionService: TransactionService) { }

  // 1. Ambil semua data transaksi kasir (Beserta list obat di dalamnya)
  @Get()
  findAll() {
    return this.transactionService.findAll();
  }

  // 2. Ambil detail satu transaksi berdasarkan ID Transaksi
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.transactionService.findOne(Number(id));
  }

  // 3. Ambil data transaksi berdasarkan ID Janji Temu (Appointment)
  @Get('appointment/:appointmentId')
  findByAppointment(@Param('appointmentId') appointmentId: string) {
    return this.transactionService.findByAppointment(Number(appointmentId));
  }

  // 4. Update status pembayaran (Misal jika kasir ingin set manual PENDING / PAID)
  @Patch('appointment/:appointmentId/status')
  updateStatusBayar(
    @Param('appointmentId') appointmentId: string,
    @Body('status') status: 'PENDING' | 'PAID',
  ) {
    return this.transactionService.updateStatusBayar(Number(appointmentId), status);
  }
}