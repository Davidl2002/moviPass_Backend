import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vehicle } from './entities/vehicle.entity';
import { Cooperative } from 'src/cooperatives/entities/cooperative.entity';
import { Seat } from 'src/seats/entities/seat.entity';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { SeatType } from 'src/seat-type/entities/seat-type.entity';

@Injectable()
export class VehiclesService {
  constructor(
    @InjectRepository(Vehicle) private vehicleRepo: Repository<Vehicle>,
    @InjectRepository(Cooperative) private coopRepo: Repository<Cooperative>,
    @InjectRepository(Seat) private seatRepo: Repository<Seat>,
    @InjectRepository(SeatType) private typeRepo: Repository<SeatType>,
  ) {}

  async create(dto: CreateVehicleDto) {
    const cooperative = await this.coopRepo.findOne({
      where: { id: dto.cooperative_id },
    });
    if (!cooperative) throw new NotFoundException('La cooperativa no existe');

    const distribution = dto.seat_distribution ?? [];
    const sum = distribution.reduce((s, it) => s + (it.count ?? 0), 0);
    if (sum > dto.seat_count) {
      throw new BadRequestException(
        `La suma de seats en la distribución (${sum}) excede seat_count (${dto.seat_count})`,
      );
    }

    const vehicle = this.vehicleRepo.create({
      cooperative,
      cooperative_id: cooperative.id,
      number: dto.number,
      plate: dto.plate,
      chassis_brand: dto.chassis_brand,
      body_brand: dto.body_brand,
      seat_count: dto.seat_count,
      status: dto.status,
      image_url: dto.image_url,
      available: true,
    });

    const savedVehicle = await this.vehicleRepo.save(vehicle);

    // Crear asientos por distribución
    let currentSeatNumber = 1;

    for (const item of distribution) {
      const type = await this.typeRepo.findOne({
        where: { id: item.seat_type_id },
      });
      if (!type)
        throw new NotFoundException(`SeatType #${item.seat_type_id} not found`);

      const seatsToCreate: Partial<Seat>[] = [];
      for (let i = 0; i < item.count; i++) {
        seatsToCreate.push({
          vehicle_id: savedVehicle.id,
          seat_type_id: type.id,
          seat_number: currentSeatNumber,
          name: `${type.name}-${currentSeatNumber}`,
          is_available: true,
        });
        currentSeatNumber++;
      }
      if (seatsToCreate.length) {
        const created = this.seatRepo.create(seatsToCreate);
        await this.seatRepo.save(created);
      }
    }

    // Crear los asientos restantes como 'normal' (o primer tipo disponible)
    const remaining = dto.seat_count - (currentSeatNumber - 1);
    if (remaining > 0) {
      let normalType = await this.typeRepo.findOne({
        where: { name: 'normal' },
      });
      if (!normalType) normalType = await this.typeRepo.findOne({});

      const remainingSeats: Partial<Seat>[] = [];
      for (let i = 0; i < remaining; i++) {
        remainingSeats.push({
          vehicle_id: savedVehicle.id,
          seat_type_id: normalType ? normalType.id : undefined, // ← CORREGIDO
          seat_number: currentSeatNumber,
          name: normalType
            ? `${normalType.name}-${currentSeatNumber}`
            : `seat-${currentSeatNumber}`,
          is_available: true,
        });
        currentSeatNumber++;
      }

      if (remainingSeats.length) {
        const created = this.seatRepo.create(remainingSeats);
        await this.seatRepo.save(created);
      }
    }

    return this.vehicleRepo.findOne({
      where: { id: savedVehicle.id },
      relations: ['cooperative', 'seats', 'seats.seat_type'],
    });
  }

  findAll() {
    return this.vehicleRepo.find({
      relations: ['cooperative', 'seats', 'seats.seat_type'],
    });
  }

  async findOne(id: number) {
    const v = await this.vehicleRepo.findOne({
      where: { id },
      relations: ['cooperative', 'seats', 'seats.seat_type'],
    });
    if (!v) throw new NotFoundException(`Vehicle #${id} not found`);
    return v;
  }

  async update(id: number, dto: UpdateVehicleDto) {
    const vehicle = await this.findOne(id);
    Object.assign(vehicle, dto);
    return this.vehicleRepo.save(vehicle);
  }

  async remove(id: number) {
    const vehicle = await this.findOne(id);
    return this.vehicleRepo.remove(vehicle);
  }
}
