import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateObatDto {
  @IsNotEmpty()
  @IsString()
  name!: string;

  @IsNotEmpty()
  @IsString()
  type!: string;

  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number) // Memastikan string angka dari multipart/form atau query otomatis dikonversi ke number
  price!: number;

  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  stock!: number;

  @IsOptional()
  @IsString()
  image?: string; // Menyimpan data string Base64 foto obat (Opsional)
}