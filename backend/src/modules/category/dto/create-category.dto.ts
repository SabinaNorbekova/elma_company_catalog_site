import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class createCategoryDto {
    @ApiProperty({
        description: 'The name of the category',
        example: 'Universal salfetkalar',
    })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({
        description: 'The description of the category',
        example: 'Bu yerda kategoriya uchun qisqa tavsif yoziladi',
        required: false,
    })
    @IsString()
    @IsOptional()
    description?: string;
}