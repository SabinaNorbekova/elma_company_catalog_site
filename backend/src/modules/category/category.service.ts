import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { createCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoryService {
  constructor(private prisma: PrismaService) {}

  async createCategory(data: createCategoryDto) {
    const category = await this.prisma.category.create({
      data,
    });
    return {
      success: true,
      message: 'Category created successfully',
      data: category,
    };
    }

  async getAllCategories() {
    const categories = await this.prisma.category.findMany();
    return {
      success: true,
      message: 'Categories retrieved successfully',
      data: categories,
    };
  }

  async getCategoryById(id: number) {
    const category = await this.prisma.category.findUnique({
      where: { id },
    });

    if (!category)
      throw new NotFoundException(`category not found`);

    return {
      success: true,
      message: 'Category retrieved successfully',
      data: category,
    };
  }
  
    async updateCategory(id: number, data: UpdateCategoryDto) {
        const category = await this.prisma.category.findUnique({ where: { id } });
        if (!category) throw new NotFoundException(`category not found`);
        
        const updatedCategory = await this.prisma.category.update({
            where: { id },
            data
        })

        return {
            success: true,
            message: 'category updated successfully',
            data:updatedCategory
        }
    }

    async deleteCategory(id: number) {
        const category = await this.prisma.category.findUnique({ where: { id } })
        
        if (!category) throw new NotFoundException('category not found')
        
        const deleteCategory = await this.prisma.category.delete({ where: { id } })
        
        return {
            success: true,
            message: 'category deleted successfully'
        }
    }
}
