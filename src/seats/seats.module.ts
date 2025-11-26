import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Seat } from './entities/seat.entity';
import { SeatsService } from './seats.service';
import { SeatsController } from './seats.controller';
import { Vehicle } from 'src/vehicles/entities/vehicle.entity';
import { SeatType } from 'src/seat-type/entities/seat-type.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Seat, Vehicle, SeatType])],
  controllers: [SeatsController],
  providers: [SeatsService],
  exports: [SeatsService],
})
export class SeatsModule {}
