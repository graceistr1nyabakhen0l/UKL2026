import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { MessageService } from './message.service';

@Controller('message')
export class MessageController {
    constructor(private messageService: MessageService) { }

    @Post() create(@Body() body: any) { return this.messageService.create(body); }
    @Get() findAll() { return this.messageService.findAll(); }
    @Get('room/:appointmentId') findByAppointment(@Param('appointmentId') appointmentId: string) { return this.messageService.findByAppointment(Number(appointmentId)); }
    @Put(':id') update(@Param('id') id: string, @Body() body: any) { return this.messageService.update(Number(id), body); }
    @Delete(':id') remove(@Param('id') id: string) { return this.messageService.remove(Number(id)); }
}