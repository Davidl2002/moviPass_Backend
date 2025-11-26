import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { CreateSeatTypeDto } from './dto/create-seat-type.dto';
import { SeatTypesService } from './seat-type.service';

@Controller('seat-types')
export class SeatTypesController {
  constructor(private readonly svc: SeatTypesService) {}

  @Post()
  create(@Body() dto: CreateSeatTypeDto) {
    return this.svc.create(dto);
  }

  @Get()
  findAll() {
    return this.svc.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.svc.findOne(+id);
  }
}
