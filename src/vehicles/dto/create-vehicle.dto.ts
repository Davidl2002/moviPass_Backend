import { IsNotEmpty, IsNumber, IsString, IsOptional, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class SeatDistributionItem {
  @IsNumber()
  seat_type_id: number;

  @IsNumber()
  count: number;
}

export class CreateVehicleDto {
  @IsNotEmpty()
  @IsNumber()
  cooperative_id: number;

  @IsString()
  @IsNotEmpty()
  number: string;

  @IsString()
  @IsNotEmpty()
  plate: string;

  @IsString()
  chassis_brand: string;

  @IsString()
  body_brand: string;

  @IsNumber()
  seat_count: number; // total seats

  @IsString()
  status: string; // activo, inactivo, mantenimiento

  @IsOptional()
  @IsString()
  image_url?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SeatDistributionItem)
  seat_distribution?: SeatDistributionItem[]; // [{ seat_type_id, count }, ...]
}
