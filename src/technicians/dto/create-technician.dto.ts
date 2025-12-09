import { IsNotEmpty, IsBoolean } from 'class-validator';

export class CreateTechnicianDto {
  @IsNotEmpty() name: string;
  @IsNotEmpty() specialty: string;
  @IsBoolean() availability: boolean;
  // eslint-disable-next-line prettier/prettier
}