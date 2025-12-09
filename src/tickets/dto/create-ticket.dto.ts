import { IsNotEmpty, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TicketStatus } from '../ticket.entity';

export class CreateTicketDto {
  @ApiProperty({
    example: 'Error en el servidor',
    description: 'Título del ticket',
  })
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    example: 'El servidor no responde desde ayer',
    description: 'Descripción detallada del problema',
  })
  @IsNotEmpty()
  description: string;

  @ApiProperty({
    example: 1,
    description: 'ID de la categoría asociada',
  })
  @IsNotEmpty()
  categoryId: number;

  @ApiProperty({
    example: 2,
    description: 'ID del cliente que reporta el ticket',
  })
  @IsNotEmpty()
  clientId: number;

  @ApiProperty({
    example: 3,
    description: 'ID del técnico asignado (opcional)',
    required: false,
  })
  technicianId?: number;

  @ApiProperty({
    enum: TicketStatus,
    example: TicketStatus.OPEN,
    description: 'Estado inicial del ticket',
    required: false,
  })
  @IsEnum(TicketStatus)
  status?: TicketStatus;
}
