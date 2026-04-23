import { IsString, IsEmail, MinLength, Matches } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'

export class CreateUserDto {

  @ApiProperty()
  @IsEmail({}, { message: 'Email inválido' })
  email: string

  @ApiProperty()
  @IsString()
  @Matches(/^[A-Za-zÀ-ÿ\s]+$/, { message: 'O nome deve conter apenas letras e espaços' })
  fullName: string

  @ApiProperty()
  @IsString()
  @MinLength(6, { message: 'A senha deve ter no mínimo 6 caracteres' })
  @Matches(/^[A-Za-z0-9]+$/, { message: 'A senha deve conter apenas letras e números' })
  password: string

  @ApiProperty()
  @IsString()
  cpf: string

  @ApiProperty()
  @IsString()
  phone: string

  @ApiProperty()
  @IsString()
  street: string

  @ApiProperty()
  @IsString()
  number: string

  @ApiProperty({ required: false })
  @IsString()
  complement?: string

  @ApiProperty()
  @IsString()
  neighborhood: string

  @ApiProperty()
  @IsString()
  city: string

  @ApiProperty()
  @IsString()
  state: string

  @ApiProperty()
  @IsString()
  zipCode: string
}