import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) { }

  async findAll() {
    return this.prisma.order.findMany({
      include: {
        items: { include: { product: true } },
        //Permite exibir dados do usuario e do fornecedor ao retornar os dados do pedido (order)
        user: true,
        supplier: true,
      },
    });
  }

  async findOne(id: string) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: {
        items: { include: { product: true } },
        user: true,
        supplier: true,
      },
    });

    if (!order) {
      throw new NotFoundException('Pedido não encontrado');
    }

    return order;
  }

  async create(data: CreateOrderDto) {
    return this.prisma.order.create({
      data: {
        userId: data.userId,
        supplierId: data.supplierId,
        total: data.total,
        items: {
          create: data.items.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price, // unitário vindo do front
          })),
        },
      },
      include: {
        items: { include: { product: true } },
        user: true,
      },
    });
  }

  async update(id: string, data: UpdateOrderDto) {
    const order = await this.validateOrderExists(id);
    return this.prisma.order.update({
      where: { id },
      data: {
        status: data.status ?? order.status
      },
      include: {
        items: { include: { product: true } },
        user: true,
      },
    });
  }

  // Remove pedido
  async remove(id: string) {
    const order = await this.prisma.order.findUnique({
      where: { id },
    });

    if (!order) {
      throw new NotFoundException('Pedido não encontrado');
    }

    return this.prisma.order.delete({
      where: { id },
      include: {
        items: { include: { product: true } },
        user: true,
      },
    });
  }

  private async validateOrderExists(id: string) {
    const order = await this.prisma.order.findUnique({
      where: { id }
    });

    if (!order) {
      throw new NotFoundException('Produto não encontrado');
    }

    return order;
  }
}