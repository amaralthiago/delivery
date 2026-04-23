import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) { }

  async findAll() {
  return this.prisma.user.findMany({
    orderBy: { createdAt: 'asc' },
    select: {
      id: true,
      fullName: true,
      email: true,
      createdAt: true,
    }
  });
}

  async findOne(id: string) {
    return this.validateUserExists(id);
  }

  async create(data: CreateUserDto) {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    data.password = hashedPassword;

    console.log(data)

    return this.prisma.user.create({
      data
    });
  }

  async update(id: string, data: UpdateUserDto) {
    const user = await this.validateUserExists(id);

    let hashedPassword = undefined;
    if (data.password) {
      hashedPassword = await bcrypt.hash(data.password, 10);
    }

    return this.prisma.user.update({
      where: { id },
      data: {
        email: data.email ?? user.email,
        fullName: data.fullName ?? user.fullName,
        password: hashedPassword ?? user.password,
        cpf: data.cpf ?? user.cpf,
        phone: data.phone ?? user.phone,
        street: data.street ?? user.street,
        number: data.number ?? user.number,
        complement: data.complement ?? user.complement,
        neighborhood: data.neighborhood ?? user.neighborhood,
        city: data.city ?? user.city,
        state: data.state ?? user.state,
        zipCode: data.zipCode ?? user.zipCode,
      }
    });
  }

  async remove(id: string) {
    await this.validateUserExists(id);

    return this.prisma.user.delete({
      where: { id },
    });
  }

  private async validateUserExists(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    return user;
  }
}