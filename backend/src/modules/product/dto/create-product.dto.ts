import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  IsUrl,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty({
    description: 'The name of the product',
    example: 'Universal salfetka delfin',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'The description of the product',
    example: 'Bu yerda mahsulot uchun qisqa tavsif yoziladi',
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    description: 'The price of the product',
    example: 10000,
  })
  @IsNotEmpty()
  @IsInt()
  @Min(0, { message: 'Price must be a positive number' })
  price: number;

  @ApiProperty({
    description: 'The category ID of the product',
    example: 1,
  })
  @IsInt()
  @IsNotEmpty()
  categoryId: number;

  @ApiProperty({
    description: 'attributes of the product',
    example: { color: 'red', size: 'M' },
  })
  @IsObject()
  @IsOptional()
  attributes?: object;

  @ApiProperty({
    description: 'The image URL of the product',
    example: 'https://example.com/image.jpg',
  })
  @IsUrl()
  @IsOptional()
  imageUrl?: string;

  @ApiProperty({
    description: 'Mahsulot sotuvda mavjudligi',
    example: true,
  })
  @IsBoolean()
  @IsOptional()
  inStock?: boolean;
}
