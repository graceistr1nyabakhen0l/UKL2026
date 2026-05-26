import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common';
import { DoctorService } from './dokter.service';

@Controller('dokter')
export class DoctorController {
    constructor(private doctorService: DoctorService) { }

    @Post() create(@Body() body: any) { return this.doctorService.create(body); }
    @Get() findAll(@Query('search') search: string) { return this.doctorService.findAll(search); }
    @Get(':id') findOne(@Param('id') id: string) { return this.doctorService.findOne(Number(id)); }
    @Put(':id') update(@Param('id') id: string, @Body() body: any) { return this.doctorService.update(Number(id), body); }
    @Delete(':id') remove(@Param('id') id: string) { return this.doctorService.remove(Number(id)); }
}