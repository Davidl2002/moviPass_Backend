import { IsString, IsBoolean, IsOptional, IsEmail } from 'class-validator';

export class CreateCooperativeDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  logo?: string;

  @IsEmail()
  email: string;

  @IsString()
  phone: string;

  @IsString()
  address: string;

  @IsString()
  ruc: string;

  @IsOptional()
  @IsBoolean()
  status?: boolean;
}
