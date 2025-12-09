import { IsEmail, IsNotEmpty } from 'class-validator';

export class CreateClientDto {
  @IsNotEmpty() name: string;
  @IsNotEmpty() company: string;
  @IsEmail() contactEmail: string;
  // eslint-disable-next-line prettier/prettier
}