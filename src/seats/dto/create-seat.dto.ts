import { IsNumber, IsString, IsBoolean, IsOptional } from 'class-validator';

export class CreateSeatDto {
  @IsNumber()
  vehicle_id: number;

  @IsNumber()
  seat_type_id: number;

  @IsNumber()
  seat_number: number;

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsBoolean()
  is_available?: boolean = true;
}
