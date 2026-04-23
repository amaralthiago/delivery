import { IsOptional, IsString, IsEmail, MinLength, Matches, ValidateNested } from 'class-validator';

export class UpdateUserDto {
  @IsOptional()
  @IsEmail({}, { message: 'Email inválido' })
  email?: string;

  @IsOptional()
  @IsString()
  @Matches(/^[A-Za-zÀ-ÿ\s]+$/, { message: 'O nome deve conter apenas letras e espaços' })
  fullName?: string;

  @IsOptional()
  @IsString()
  @MinLength(6, { message: 'A senha deve ter no mínimo 6 caracteres' })
  @Matches(/^[A-Za-z0-9]+$/, { message: 'A senha deve conter apenas letras e números' })
  password?: string;

  @IsOptional()
  @Matches(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, { message: 'CPF inválido' })
  cpf?: string;

  @IsOptional()
  @Matches(/^\(?\d{2}\)?\s?\d{4,5}-\d{4}$/, { message: 'Telefone inválido' })
  phone?: string;

  @IsOptional()
  @IsString()
  street?: string;

  @IsOptional()
  @IsString()
  number?: string;

  @IsOptional()
  @IsString()
  complement?: string;

  @IsOptional()
  @IsString()
  neighborhood?: string;

  @IsOptional()
  @IsString()
  city?: string;

  @IsOptional()
  @IsString()
  state?: string;

  @IsOptional()
  @Matches(/^\d{5}-\d{3}$/, { message: 'CEP inválido' })
  zipCode?: string;
}