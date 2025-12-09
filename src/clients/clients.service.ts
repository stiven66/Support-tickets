/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Client } from './client.entity';
import { Repository } from 'typeorm';
import { CreateClientDto } from './dto/create-client.dto';

@Injectable()
export class ClientsService {
  constructor(@InjectRepository(Client) private readonly repo: Repository<Client>) {}

  create(dto: CreateClientDto) {
    const client = this.repo.create(dto);
    return this.repo.save(client);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const client = await this.repo.findOne({ where: { id } });
    if (!client) throw new NotFoundException('Client not found');
    return client;
  }

  async update(id: number, partial: Partial<CreateClientDto>) {
    const client = await this.findOne(id);
    Object.assign(client, partial);
    return this.repo.save(client);
  }

  async remove(id: number) {
    const client = await this.findOne(id);
    await this.repo.remove(client);
    return { deleted: true };
  }
}
