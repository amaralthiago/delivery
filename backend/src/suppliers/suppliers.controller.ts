import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  ParseUUIDPipe,
} from '@nestjs/common';
import { SuplliersService } from './suppliers.service';
import { CreateSupplierDto } from './dto/create-supplier.dto';

@Controller('suppliers')
export class SuppliersController {
  constructor(private readonly suplliersService: SuplliersService) { }

  @Get()
  findAll() {
    return this.suplliersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    console.log(id)
    return this.suplliersService.findOne(id);
  }

  @Post()
  create(@Body() createSupplierDto: CreateSupplierDto) {
    return this.suplliersService.create(createSupplierDto);
  }

  @Delete(':id')
  remove(
    @Param('id', new ParseUUIDPipe()) id: string
  ) {
    return this.suplliersService.remove(id);
  }
}