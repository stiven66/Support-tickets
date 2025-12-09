/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Technician } from './technician.entity';
import { Repository } from 'typeorm';
import { CreateTechnicianDto } from 'src/technicians/dto/create-technician.dto';

@Injectable()
export class TechniciansService {
  constructor(@InjectRepository(Technician) private readonly repo: Repository<Technician>) {}

  create(dto: CreateTechnicianDto) {
    const tech = this.repo.create(dto);
    return this.repo.save(tech);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const tech = await this.repo.findOne({ where: { id } });
    if (!tech) throw new NotFoundException('Technician not found');
    return tech;
  }

  async update(id: number, partial: Partial<CreateTechnicianDto>) {
    const tech = await this.findOne(id);
    Object.assign(tech, partial);
    return this.repo.save(tech);
  }

  async remove(id: number) {
    const tech = await this.findOne(id);
    await this.repo.remove(tech);
    return { deleted: true };
  }
}
