import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SeatType } from './entities/seat-type.entity';
import { CreateSeatTypeDto } from './dto/create-seat-type.dto';

@Injectable()
export class SeatTypesService {
  constructor(
    @InjectRepository(SeatType)
    private repo: Repository<SeatType>,
  ) {}

  create(dto: CreateSeatTypeDto) {
    const s = this.repo.create(dto);
    return this.repo.save(s);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const t = await this.repo.findOne({ where: { id } });
    if (!t) throw new NotFoundException(`SeatType #${id} not found`);
    return t;
  }
}
