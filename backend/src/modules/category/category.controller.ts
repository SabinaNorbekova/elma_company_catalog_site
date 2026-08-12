import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { CategoryService } from './category.service';
import { createCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Controller('category')
export class CategoryController {
    constructor(private readonly categoryService: CategoryService) { }
    
    @Post()
    create(@Body() createCategoryDto: createCategoryDto) {
        return this.categoryService.createCategory(createCategoryDto)
    }

    @Get()
    getAll() {
        return this.categoryService.getAllCategories()
    }

    @Get(':id')
    getById(@Param('id', ParseIntPipe) id: number) {
        return this.categoryService.getCategoryById(id)
    }

    @Patch(':id')
    update(@Param('id',ParseIntPipe) id: number, @Body() updateCategoryDto: UpdateCategoryDto) {
        return this.categoryService.updateCategory(id, updateCategoryDto)
    }   

    @Delete(':id') 
    delete(@Param('id',ParseIntPipe) id: number) {
        return this.categoryService.deleteCategory(id)
    }

}
