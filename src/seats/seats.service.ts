import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Seat } from './entities/seat.entity';
import { CreateSeatDto } from './dto/create-seat.dto';
import { Vehicle } from 'src/vehicles/entities/vehicle.entity';
import { SeatType } from 'src/seat-type/entities/seat-type.entity';
import { UpdateSeatDto } from './dto/update-seat.dto';

@Injectable()
export class SeatsService {
  constructor(
    @InjectRepository(Seat)private readonly seatRepo: Repository<Seat>,
    @InjectRepository(Vehicle) private vehicleRepo: Repository<Vehicle>,
    @InjectRepository(SeatType) private typeRepo: Repository<SeatType>,
  ) {}

  async create(dto: CreateSeatDto) {
    const vehicle = await this.vehicleRepo.findOne({
      where: { id: dto.vehicle_id },
    });
    if (!vehicle) throw new NotFoundException('Vehicle not found');

    const type = await this.typeRepo.findOne({
      where: { id: dto.seat_type_id },
    });
    if (!type) throw new NotFoundException('SeatType not found');

    const seat = this.seatRepo.create({
      vehicle,
      vehicle_id: vehicle.id,
      seat_type: type,
      seat_type_id: type.id,
      seat_number: dto.seat_number,
      name: dto.name,
      is_available: dto.is_available ?? true,
    });

    return this.seatRepo.save(seat);
  }

  findAll() {
    return this.seatRepo.find({ relations: ['vehicle', 'seat_type'] });
  }

  async findByVehicle(vehicle_id: number) {
    return this.seatRepo.find({
      where: { vehicle: { id: vehicle_id } },
      relations: ['seat_type', 'vehicle'],
    });
  }

  async findOne(id: number) {
    const s = await this.seatRepo.findOne({
      where: { id },
      relations: ['vehicle', 'seat_type'],
    });
    if (!s) throw new NotFoundException(`Seat #${id} not found`);
    return s;
  }

  async update(id: number, dto: UpdateSeatDto) {
    const seat = await this.seatRepo.findOne({ where: { id } });
    if (!seat) throw new NotFoundException(`Seat #${id} not found`);

    Object.assign(seat, dto);
    return this.seatRepo.save(seat);
  }

  async remove(id: number) {
    return this.seatRepo.delete(id);
  }
}
