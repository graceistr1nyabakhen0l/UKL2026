import { Controller, Get, Post, Body, Put, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { ObatService } from './obat.service';
import { CreateObatDto } from './dto/create-obat.dto';
import { UpdateObatDto } from './dto/update-obat.dto';

@Controller('obat') // Hapus 'api/' supaya serasi dengan frontend
export class ObatController {
  constructor(private readonly obatService: ObatService) { }

  @Post()
  create(@Body() createObatDto: CreateObatDto) {
    return this.obatService.create(createObatDto);
  }

  @Get()
  findAll() {
    return this.obatService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.obatService.findOne(id);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateObatDto: UpdateObatDto) {
    return this.obatService.update(id, updateObatDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.obatService.remove(id);
  }
}