import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { CategoryModule } from './modules/category/category.module';
import { ProductModule } from './modules/product/product.module';
import { FileUploadModule } from './file-upload/file-upload.module';

@Module({
  imports: [PrismaModule, CategoryModule, ProductModule,FileUploadModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
