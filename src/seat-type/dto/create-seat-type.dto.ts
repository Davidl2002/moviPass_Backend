import { IsString, IsNotEmpty } from 'class-validator';

export class CreateSeatTypeDto {
  @IsString()
  @IsNotEmpty()
  name: string;
}
