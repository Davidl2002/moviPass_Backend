import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cooperative } from './entities/cooperative.entity';
import { CreateCooperativeDto } from './dto/create-cooperative.dto';
import { UpdateCooperativeDto } from './dto/update-cooperative.dto';

@Injectable()
export class CooperativesService {
  constructor(
    @InjectRepository(Cooperative)
    private readonly cooperativeRepository: Repository<Cooperative>,
  ) {}

  create(createCooperativeDto: CreateCooperativeDto) {
    const cooperative = this.cooperativeRepository.create(createCooperativeDto);
    return this.cooperativeRepository.save(cooperative);
  }

  findAll() {
    return this.cooperativeRepository.find();
  }

  async findOne(id: number) {
    const cooperative = await this.cooperativeRepository.findOne({ where: { id } });
    if (!cooperative) throw new NotFoundException(`Cooperative #${id} not found`);
    return cooperative;
  }

  async update(id: number, updateCooperativeDto: UpdateCooperativeDto) {
    const cooperative = await this.findOne(id);
    Object.assign(cooperative, updateCooperativeDto);
    return this.cooperativeRepository.save(cooperative);
  }

  async remove(id: number) {
    const cooperative = await this.findOne(id);
    return this.cooperativeRepository.remove(cooperative);
  }
}
