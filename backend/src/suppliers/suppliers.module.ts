import { Module } from '@nestjs/common';
import { SuplliersService } from './suppliers.service';
import { SuppliersController } from './suppliers.controller';

@Module({
  providers: [SuplliersService],
  controllers: [SuppliersController]
})
export class SuppliersModule {}
