import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeatType } from './entities/seat-type.entity';
import { SeatTypesService } from './seat-type.service';
import { SeatTypesController } from './seat-type.controller';

@Module({
  imports: [TypeOrmModule.forFeature([SeatType])],
  providers: [SeatTypesService],
  controllers: [SeatTypesController],
  exports: [SeatTypesService],
})
export class SeatTypesModule {}
