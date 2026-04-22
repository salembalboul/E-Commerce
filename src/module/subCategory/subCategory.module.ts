import { Module } from "@nestjs/common";
import { BrandModel, BrandRepo, CategoryModel, CategoryRepo, SubCategoryModel, SubCategoryRepo, UserModel, UserRepo } from "src/DB";
import { subCategoryController } from "./subCategory.controller";
import { S3Service, TokenService } from "src/common";
import { JwtService } from "@nestjs/jwt";
import { subCategoryService } from "./subCategory.service";


@Module({
  imports: [UserModel,BrandModel,CategoryModel,SubCategoryModel],
  controllers: [subCategoryController],
  providers: [TokenService,S3Service,BrandRepo,JwtService,UserRepo,SubCategoryRepo,subCategoryService,CategoryRepo]
})
export class subCategoryModule {}
