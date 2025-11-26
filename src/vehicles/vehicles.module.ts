import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VehiclesService } from './vehicles.service';
import { VehiclesController } from './vehicles.controller';
import { Vehicle } from './entities/vehicle.entity';
import { Cooperative } from 'src/cooperatives/entities/cooperative.entity';
import { Seat } from 'src/seats/entities/seat.entity';
import { SeatType } from 'src/seat-type/entities/seat-type.entity';

@Module({
  imports: [
  TypeOrmModule.forFeature([Vehicle, Cooperative, Seat, SeatType])
  ],
  controllers: [VehiclesController],
  providers: [VehiclesService],
  exports: [VehiclesService],
})
export class VehiclesModule {}
