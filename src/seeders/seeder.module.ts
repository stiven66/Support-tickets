import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeederService } from './seeder.service';
import { User } from '../users/user.entity';
import { Category } from '../categories/category.entity';
import { Technician } from '../technicians/technician.entity';
import { Client } from '../clients/client.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Category, Technician, Client])],
  providers: [SeederService],
})
export class SeedersModule {}
