import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Delete,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { TicketsService } from './tickets.service';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { TicketStatus } from './ticket.entity';

@ApiTags('Tickets')
@ApiBearerAuth() // habilita JWT en Swagger
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  // Admin y Cliente: crear ticket
  @Post()
  @Roles(UserRole.ADMIN, UserRole.CLIENT)
  @ApiResponse({
    status: 201,
    description: 'Ticket creado correctamente',
    schema: {
      example: {
        success: true,
        data: {
          id: 1,
          title: 'Error en el servidor',
          description: 'El servidor no responde desde ayer',
          status: 'open',
          priority: 'medium',
          createdAt: '2025-12-09T09:00:00.000Z',
          updatedAt: '2025-12-09T09:00:00.000Z',
          category: { id: 1, name: 'Infraestructura' },
          client: { id: 2, name: 'Empresa XYZ' },
          technician: null,
        },
        message: 'Operación realizada correctamente',
      },
    },
  })
  create(@Body() dto: CreateTicketDto) {
    return this.ticketsService.createTicket(dto);
  }

  // Admin: listar todos los tickets
  @Get()
  @Roles(UserRole.ADMIN)
  findAll() {
    return this.ticketsService.findAll();
  }

  // Admin: obtener ticket por ID
  @Get(':id')
  @Roles(UserRole.ADMIN)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ticketsService.findOne(id);
  }

  // Admin: actualizar ticket
  @Put(':id')
  @Roles(UserRole.ADMIN)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: Partial<CreateTicketDto>,
  ) {
    return this.ticketsService.update(id, body);
  }

  // Admin: eliminar ticket
  @Delete(':id')
  @Roles(UserRole.ADMIN)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.ticketsService.remove(id);
  }

  // Técnico: ver tickets asignados
  @Get('technician/:id')
  @Roles(UserRole.TECHNICIAN)
  findByTechnician(@Param('id', ParseIntPipe) id: number) {
    return this.ticketsService.findByTechnician(id);
  }

  // Técnico: actualizar estado
  @Patch(':id/status')
  @Roles(UserRole.TECHNICIAN)
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('status') status: TicketStatus,
  ) {
    return this.ticketsService.updateStatus(id, status);
  }

  // Admin: asignar técnico a ticket (valida <=5 en progreso)
  @Patch(':id/assign/:technicianId')
  @Roles(UserRole.ADMIN)
  assignTechnician(
    @Param('id', ParseIntPipe) ticketId: number,
    @Param('technicianId', ParseIntPipe) technicianId: number,
  ) {
    return this.ticketsService.assignTechnician(ticketId, technicianId);
  }

  // Cliente: historial por cliente
  @Get('client/:id')
  @Roles(UserRole.CLIENT)
  findByClient(@Param('id', ParseIntPipe) id: number) {
    return this.ticketsService.findByClient(id);
  }
}
