import { Module } from '@nestjs/common';
import { BrandModel } from 'src/DB/models/brand.model';
import { CategoryModel } from 'src/DB/models/category.model';
import { SubCategoryModel } from 'src/DB/models/subCategory.model';
import { UserModel } from 'src/DB/models/user.model';
import { TokenService } from 'src/common/service/token.service';
import { S3Service } from 'src/common/service/s3.service';
import { BrandRepo } from 'src/DB/repositories/brand.repo';
import { JwtService } from '@nestjs/jwt';
import { CategoryRepo, ProductModel, ProductRepo, SubCategoryRepo, UserRepo } from 'src/DB';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';

@Module({
  imports: [UserModel,BrandModel,CategoryModel,SubCategoryModel,ProductModel],
  controllers: [ProductController],
  providers: [ProductService,TokenService,S3Service,ProductRepo,JwtService,UserRepo,BrandRepo,CategoryRepo,SubCategoryRepo]
})
export class ProductModule {}
