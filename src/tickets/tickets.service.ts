// src/tickets/tickets.service.ts
import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ticket, TicketStatus } from './ticket.entity';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { Category } from '../categories/category.entity';
import { Client } from '../clients/client.entity';
import { Technician } from '../technicians/technician.entity';

@Injectable()
export class TicketsService {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  findOne(id: number) {
    throw new Error('Method not implemented.');
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  update(id: number, body: Partial<CreateTicketDto>) {
    throw new Error('Method not implemented.');
  }
  findAll() {
    throw new Error('Method not implemented.');
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  remove(id: number) {
    throw new Error('Method not implemented.');
  }
  constructor(
    @InjectRepository(Ticket)
    private readonly ticketRepository: Repository<Ticket>,

    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,

    @InjectRepository(Client)
    private readonly clientRepository: Repository<Client>,

    @InjectRepository(Technician)
    private readonly technicianRepository: Repository<Technician>,
  ) {}

  // Crear ticket validando categoría y cliente
  async createTicket(dto: CreateTicketDto): Promise<Ticket> {
    const category = await this.categoryRepository.findOne({
      where: { id: dto.categoryId },
    });
    if (!category) {
      throw new BadRequestException('Invalid category');
    }

    const client = await this.clientRepository.findOne({
      where: { id: dto.clientId },
    });
    if (!client) {
      throw new BadRequestException('Invalid client');
    }

    const ticket = this.ticketRepository.create({
      title: dto.title,
      description: dto.description,
      category,
      client,
      status: TicketStatus.OPEN,
    });

    return this.ticketRepository.save(ticket);
  }

  // Asignar técnico validando máximo 5 tickets en progreso
  async assignTechnician(
    ticketId: number,
    technicianId: number,
  ): Promise<Ticket> {
    const technician = await this.technicianRepository.findOne({
      where: { id: technicianId },
      relations: ['tickets'],
    });

    if (!technician) {
      throw new BadRequestException('Technician not found');
    }

    const inProgressCount = technician.tickets.filter(
      (t) => t.status === TicketStatus.IN_PROGRESS,
    ).length;

    if (inProgressCount >= 5) {
      throw new BadRequestException(
        'Technician already has 5 tickets in progress',
      );
    }

    const ticket = await this.ticketRepository.findOne({
      where: { id: ticketId },
    });
    if (!ticket) {
      throw new NotFoundException('Ticket not found');
    }

    ticket.technician = technician;
    ticket.status = TicketStatus.IN_PROGRESS;

    return this.ticketRepository.save(ticket);
  }

  // Actualizar estado validando secuencia
  async updateStatus(
    ticketId: number,
    newStatus: TicketStatus,
  ): Promise<Ticket> {
    const ticket = await this.ticketRepository.findOne({
      where: { id: ticketId },
    });
    if (!ticket) {
      throw new NotFoundException('Ticket not found');
    }

    const validTransitions: Record<TicketStatus, TicketStatus[]> = {
      [TicketStatus.OPEN]: [TicketStatus.IN_PROGRESS],
      [TicketStatus.IN_PROGRESS]: [TicketStatus.RESOLVED],
      [TicketStatus.RESOLVED]: [TicketStatus.CLOSED],
      [TicketStatus.CLOSED]: [],
    };

    if (!validTransitions[ticket.status].includes(newStatus)) {
      throw new BadRequestException(
        `Invalid status transition from ${ticket.status} to ${newStatus}`,
      );
    }

    ticket.status = newStatus;
    return this.ticketRepository.save(ticket);
  }

  // Consultar tickets por cliente
  async findByClient(clientId: number): Promise<Ticket[]> {
    return this.ticketRepository.find({
      where: { client: { id: clientId } },
      relations: ['category', 'technician', 'client'],
    });
  }

  // Consultar tickets por técnico
  async findByTechnician(technicianId: number): Promise<Ticket[]> {
    return this.ticketRepository.find({
      where: { technician: { id: technicianId } },
      relations: ['category', 'technician', 'client'],
    });
  }
}
