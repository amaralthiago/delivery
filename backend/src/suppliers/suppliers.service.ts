import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSupplierDto } from './dto/create-supplier.dto';

@Injectable()
export class SuplliersService {
    constructor(private prisma: PrismaService) { }

    async findAll() {
        return this.prisma.supplier.findMany();
    }

    async findOne(id: string) {
        return this.validateSupplierExists(id);
    }

    async create(data: CreateSupplierDto) {
        return this.prisma.supplier.create({
            data
        });
    }

    async remove(id: string) {
        await this.validateSupplierExists(id);
        return this.prisma.supplier.delete({
            where: { id },
        });
    }

    private async validateSupplierExists(id: string) {
        const user = await this.prisma.supplier.findUnique({
            where: { id },
        });

        if (!user) {
            throw new NotFoundException('Fornecedor não encontrado');
        }

        return user;
    }
}