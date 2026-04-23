import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  UseGuards,
  Request,
  ParseUUIDPipe,
  ForbiddenException
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from 'src/auth/jwt/jwt.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  // 🔒 Lista todos os usuários
  @Get()
  //@UseGuards(JwtAuthGuard)
  findAll() {
    return this.usersService.findAll();
  }

  // 🔒 Dados do usuário logado
  @Get('me')
  @UseGuards(JwtAuthGuard)
  getMe(@Request() req) {
    return this.usersService.findOne(req.user.sub);
  }

  // 🔒 Buscar usuário por ID
  @Get(':id')
  ///@UseGuards(JwtAuthGuard)
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.usersService.findOne(id);
  }

  // ✅ Cadastro público
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  // 🔒 Atualização: só o próprio usuário
  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Request() req,
    @Body() updateUserDto: UpdateUserDto
  ) {
    if (req.user.sub !== id) {
      throw new ForbiddenException('Acesso negado');
    }
    return this.usersService.update(id, updateUserDto);
  }

  // 🔒 Exclusão: só o próprio usuário
  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(
    @Param('id', new ParseUUIDPipe()) id: string
  ) {
    return this.usersService.remove(id);
  }
}