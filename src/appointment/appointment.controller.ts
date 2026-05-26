import { Controller, Get, Post, Patch, Body, Param, BadRequestException } from '@nestjs/common';
import { AppointmentService } from './appointment.service';

@Controller('appointment')
export class AppointmentController {
    constructor(private appointmentService: AppointmentService) { }

    @Post()
    create(@Body() body: any) {
        return this.appointmentService.create(body);
    }

    @Get()
    findAll() {
        return this.appointmentService.findAll();
    }

    @Get('patient/:userId')
    findByPatient(@Param('userId') userId: string) {
        return this.appointmentService.findByPatient(Number(userId));
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.appointmentService.findOne(Number(id));
    }

    @Patch(':id/status')
    updateStatus(@Param('id') id: string, @Body('status') status: string) {
        if (!status) {
            throw new BadRequestException('Field status tidak boleh kosong.');
        }

        // Normalisasi teks menjadi HURUF BESAR agar cocok dengan enum database
        const normalizedStatus = status.toUpperCase().trim();
        return this.appointmentService.updateStatus(Number(id), normalizedStatus);
    }

    @Patch(':id/input-obat')
    inputObat(@Param('id') id: string, @Body() body: { items: { obatId: number; quantity: number }[] }) {
        return this.appointmentService.inputObat(Number(id), body);
    }

    @Patch(':id/bayar')
    bayar(@Param('id') id: string) {
        return this.appointmentService.bayar(Number(id));
    }
}