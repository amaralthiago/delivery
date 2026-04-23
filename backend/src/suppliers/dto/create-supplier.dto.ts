import { IsString, IsEmail, MinLength, Matches } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'

export class CreateSupplierDto {

  @ApiProperty()
  @IsString()
  name: string

  @ApiProperty()
  @IsString()
  phone: string

  @ApiProperty()
  @IsString()
  street: string

  @ApiProperty()
  @IsString()
  number: string

  @ApiProperty()
  @IsString()
  neighborhood: string

  @ApiProperty()
  @IsString()
  city: string

  @ApiProperty()
  @IsString()
  state: string
}