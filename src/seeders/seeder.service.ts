import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from '../users/user.entity';
import { Category } from '../categories/category.entity';
import { Technician } from '../technicians/technician.entity';
import { Client } from '../clients/client.entity';

@Injectable()
export class SeederService implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(User) private usersRepo: Repository<User>,
    @InjectRepository(Category) private categoriesRepo: Repository<Category>,
    @InjectRepository(Technician)
    private techniciansRepo: Repository<Technician>,
    @InjectRepository(Client) private clientsRepo: Repository<Client>,
  ) {}

  async onApplicationBootstrap() {
    await this.seedUsers();
    await this.seedCategories();
    await this.seedTechnicians();
    await this.seedClients();
  }

  private async seedUsers() {
    const adminExists = await this.usersRepo.findOne({
      where: { email: 'admin@example.com' },
    });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('123456', 10);
      await this.usersRepo.save({
        name: 'Admin',
        email: 'admin@example.com',
        password: hashedPassword,
        role: UserRole.ADMIN,
      });
      console.log('✅ Usuario Admin insertado');
    }

    const clientExists = await this.usersRepo.findOne({
      where: { email: 'cliente@example.com' },
    });
    if (!clientExists) {
      const hashedPassword = await bcrypt.hash('123456', 10);
      await this.usersRepo.save({
        name: 'Cliente Demo',
        email: 'cliente@example.com',
        password: hashedPassword,
        role: UserRole.CLIENT,
      });
      console.log('✅ Usuario Cliente insertado');
    }
  }

  private async seedCategories() {
    const infraExists = await this.categoriesRepo.findOne({
      where: { name: 'Infraestructura' },
    });
    if (!infraExists) {
      await this.categoriesRepo.save({
        name: 'Infraestructura',
        description: 'Problemas de servidores y redes',
      });
      console.log('✅ Categoría Infraestructura insertada');
    }

    const softwareExists = await this.categoriesRepo.findOne({
      where: { name: 'Software' },
    });
    if (!softwareExists) {
      await this.categoriesRepo.save({
        name: 'Software',
        description: 'Errores en aplicaciones',
      });
      console.log('✅ Categoría Software insertada');
    }
  }

  private async seedTechnicians() {
    const anaExists = await this.techniciansRepo.findOne({
      where: { name: 'Ana López' },
    });
    if (!anaExists) {
      await this.techniciansRepo.save({
        name: 'Ana López',
        specialty: 'Redes',
        availability: true,
      });
      console.log('✅ Técnico Ana López insertado');
    }

    const carlosExists = await this.techniciansRepo.findOne({
      where: { name: 'Carlos Ruiz' },
    });
    if (!carlosExists) {
      await this.techniciansRepo.save({
        name: 'Carlos Ruiz',
        specialty: 'Software',
        availability: true,
      });
      console.log('✅ Técnico Carlos Ruiz insertado');
    }
  }

  private async seedClients() {
    const xyzExists = await this.clientsRepo.findOne({
      where: { company: 'XYZ Corp' },
    });
    if (!xyzExists) {
      await this.clientsRepo.save({
        name: 'Empresa XYZ',
        company: 'XYZ Corp',
        contactEmail: 'contacto@xyz.com',
      });
      console.log('✅ Cliente Empresa XYZ insertado');
    }

    const abcExists = await this.clientsRepo.findOne({
      where: { company: 'ABC Ltda' },
    });
    if (!abcExists) {
      await this.clientsRepo.save({
        name: 'Empresa ABC',
        company: 'ABC Ltda',
        contactEmail: 'info@abc.com',
      });
      console.log('✅ Cliente Empresa ABC insertado');
    }
  }
}
