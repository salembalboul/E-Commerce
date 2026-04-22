import { Module } from '@nestjs/common';
import { BrandModel } from 'src/DB/models/brand.model';
import { UserModel } from 'src/DB/models/user.model';
import { TokenService } from 'src/common/service/token.service';
import { S3Service } from 'src/common/service/s3.service';
import { BrandRepo } from 'src/DB/repositories/brand.repo';
import { JwtService } from '@nestjs/jwt';
import { CategoryModel, CategoryRepo, UserRepo } from 'src/DB';
import { categoryController } from './category.controller';
import { categoryService } from './category.service';

@Module({
  imports: [UserModel,BrandModel,CategoryModel],
  controllers: [categoryController],
  providers: [TokenService,S3Service,BrandRepo,JwtService,UserRepo,CategoryRepo,categoryService]
})
export class CategoryModule {}
