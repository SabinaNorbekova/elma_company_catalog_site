import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { CategoryModule } from './modules/category/category.module';
import { ProductService } from './modules/product/product.service';
import { ProductController } from './modules/product/product.controller';
import { ProductModule } from './modules/product/product.module';
import { FileUploadModule } from './file-upload/file-upload.module';

@Module({
  imports: [PrismaModule, CategoryModule, ProductModule,FileUploadModule],
  controllers: [AppController, ProductController],
  providers: [AppService, ProductService],
})
export class AppModule {}
