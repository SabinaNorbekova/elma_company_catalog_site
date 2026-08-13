import { ApiProperty } from '@nestjs/swagger';
import { Type, Transform } from 'class-transformer';
import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Universal salfetka delfin' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'Bu yerda mahsulot uchun qisqa tavsif yoziladi',
    required: false,
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 10000 })
  @Type(() => Number)
  @IsInt()
  @Min(0, { message: 'Price must be a positive number' })
  price: number;

  @ApiProperty({ example: 1 })
  @Type(() => Number)
  @IsInt()
  @IsNotEmpty()
  categoryId: number;

  @ApiProperty({
    example: '{"rang":"oq","olchami":"2M"}',
    required: false,
    description:
      'JSON string sifatida yuboriladi (frontendda JSON.stringify bilan)',
  })
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      try {
        return JSON.parse(value);
      } catch {
        return value;
      }
    }
    return value;
  })
  @IsObject()
  @IsOptional()
  attributes?: Record<string, any>;

  @ApiProperty({
    required: false,
    description: "Serverda avtomatik to'ldiriladi",
  })
  @IsString()
  @IsOptional()
  imageUrl?: string;

  @ApiProperty({ example: true, required: false })
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  @IsOptional()
  inStock?: boolean;
}
