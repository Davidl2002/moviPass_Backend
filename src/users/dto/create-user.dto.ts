import { IsString, IsEmail, IsOptional, IsInt } from 'class-validator';

export class CreateUserDto {
  @IsString()
  dni: string;

  @IsString()
  name: string;

  @IsString()
  last_name: string;

  @IsString()
  user_name: string;

  @IsEmail()
  email: string;

  @IsString()
  phone: string;

  @IsString()
  password: string;

  @IsString()
  address: string;

  @IsInt()
  role_id: number;

  @IsOptional()
  @IsInt()
  cooperative_id?: number | null;
}
