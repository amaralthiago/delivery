import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
    constructor(private prisma: PrismaService) { } // Injeta PrismaService, não PrismaClient

    async findAll() {
        return this.prisma.product.findMany();
    }

    async findOne(id: string) {
        const product = await this.prisma.product.findUnique({
            where: { id }
        });

        if (!product) {
            throw new NotFoundException('Produto não encontrado');
        }

        return product;
    }

    async create(data: CreateProductDto) {
        return this.prisma.product.create({
            data
        });
    }

    async update(id: string, data: UpdateProductDto) {
        const product = await this.validateProductExists(id);

        return this.prisma.product.update({
            where: { id },
            data: {
                name: data.name ?? product.name,
                description: data.description ?? product.description,
                price: data.price ?? product.price,
                category: data.category ?? product.category,
                imageUrl: data.imageUrl ?? product.imageUrl
            }
        });
    }

    async remove(id: string) {
        await this.validateProductExists(id);

        return this.prisma.product.delete({
            where: { id }
        });
    }

    private async validateProductExists(id: string) {
        const product = await this.prisma.product.findUnique({
            where: { id }
        });

        if (!product) {
            throw new NotFoundException('Produto não encontrado');
        }

        return product;
    }
}