import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TicketsService } from './tickets.service';
import { TicketsController } from './tickets.controller';
import { Ticket } from './ticket.entity';
import { Category } from '../categories/category.entity';
import { Client } from '../clients/client.entity';
import { Technician } from '../technicians/technician.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Ticket, Category, Client, Technician])],
  providers: [TicketsService],
  controllers: [TicketsController],
})
export class TicketsModule {}
