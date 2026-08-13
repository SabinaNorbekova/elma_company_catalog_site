import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

  async createProduct(data: CreateProductDto) {
    const category = await this.prisma.category.findUnique({
      where: { id: data.categoryId },
    });
    if (!category)
      throw new NotFoundException(
        `category with id ${data.categoryId} not found`,
      );

    const product = await this.prisma.product.create({
      data,
    });

    return {
      success: true,
      message: 'Product created successfully',
      data: product,
    };
  }

  async getAllProducts() {
    const products = await this.prisma.product.findMany({
      include: { category: true },
    });
    return {
      success: true,
      message: 'Products retrieved successfully',
      data: products,
    };
    }
    
    async getProductById(id: number) { 
        const product = await this.prisma.product.findUnique({
            where: { id },
            include: { category: true }
        })      

        if (!product) throw new NotFoundException(`Product with ID ${id} not found`);

        return {
            success: true,
            message: 'Product retrieved successfully',
            data: product
        }
    }

    async updateProduct(id: number, data: UpdateProductDto) {
        const product = await this.prisma.product.findUnique({ where: { id } });
        if (!product) throw new NotFoundException(`Product with ID ${id} not found`);

        if(data.categoryId) {
            const category = await this.prisma.category.findUnique({ where: { id: data.categoryId } });
            if (!category) throw new NotFoundException(`Category with ID ${data.categoryId} not found`);
        }

        const updatedProduct = await this.prisma.product.update({
            where: { id },
            data
        })

        return {
            success: true,
            message: 'Product updated successfully',
            data: updatedProduct
        }
    }

    async deleteProduct(id: number) {
        const product = await this.prisma.product.findUnique({ where: { id } })
        if (!product) throw new NotFoundException(`Product with ID ${id} not found`)

        const deletedProduct = await this.prisma.product.delete({ where: { id } })          

        return {
            success: true,
            message: 'Product deleted successfully'
        }
    }
}
