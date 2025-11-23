import { Module } from '@nestjs/common';
import { CooperativesService } from './cooperatives.service';
import { CooperativesController } from './cooperatives.controller';

@Module({
  controllers: [CooperativesController],
  providers: [CooperativesService],
})
export class CooperativesModule {}
