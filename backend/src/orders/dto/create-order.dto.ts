import { IsInt, Min, IsUUID, IsNumber, ValidateNested, ArrayMinSize } from 'class-validator';
import { Type } from 'class-transformer';

class OrderItemDto {
  @IsUUID()
  productId: string;

  @IsInt()
  @Min(1)
  quantity: number;

  @IsNumber()
  price: number; // preço unitário enviado pelo front
}

export class CreateOrderDto {
  @IsUUID()
  userId: string;

  @IsUUID()
  supplierId: string;

  @IsNumber()
  total: number; // total enviado pelo front

  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  @ArrayMinSize(1)
  items: OrderItemDto[];
}