import { Controller, Post, Body, UseInterceptors, UploadedFile, ParseFilePipe, Param, Patch, Delete, Get, Query } from '@nestjs/common';
import { S3Service } from 'src/common/service/s3.service';
import { Auth, roleType, TokenTypeEnum, UserDecorator } from 'src/common';
import { fileValidation, multerLocal } from 'src/utils';
import { FileInterceptor } from '@nestjs/platform-express';
import type { HUserDocument } from 'src/DB';
import { categoryService } from './category.service';
import { categoryDto, updatecategoryDto,CategoryIdDto,categoryQueryDto } from 'src/module/category/category.dto';

@Controller('categories')
export class categoryController {

    constructor(
        private readonly categoryService:categoryService,
        private readonly s3Service:S3Service
    ){}

//////createcategory
    @Auth({
        typeToken:TokenTypeEnum.access,
     
    })
    @UseInterceptors(FileInterceptor('attachment',multerLocal({fileTypes:fileValidation.image})))
    @Post("/create")
    async createcategory(
    @Body() categoryDto:categoryDto,
    @UserDecorator() user:HUserDocument,
    @UploadedFile(ParseFilePipe) file:Express.Multer.File
){
    const category= await this.categoryService.createcategory(categoryDto,user,file)
    return {message:"done",category}
    }


//////updatecategory
    @Auth({
        role:[roleType.admin],
        typeToken:TokenTypeEnum.access,
    })
    @Patch("/update/:id")
    async updatecategory(
    @Param() params:CategoryIdDto,    
    @Body() categoryDto:updatecategoryDto,
    @UserDecorator() user:HUserDocument,
){
    const category=await this.categoryService.updatecategory(params.id,categoryDto,user)
    return {message:"done",categoryDto}}


//////updatecategoryImage    
@Auth({
        role:[roleType.admin],
        typeToken:TokenTypeEnum.access,
    })
    @Patch("/updateImage/:id")
    @UseInterceptors(FileInterceptor('attachment',multerLocal({fileTypes:fileValidation.image})))
    async updatecategoryImage(
    @Param() params:CategoryIdDto,    
    @UserDecorator() user:HUserDocument,
    @UploadedFile(ParseFilePipe) file:Express.Multer.File
){
    const category=await this.categoryService.updatecategoryImage(params.id,user,file)
    return {message:"done",category}
    }


//////freezecategory
    @Auth({
        role:[roleType.admin],
        typeToken:TokenTypeEnum.access,
    })
    @Patch("/freeze/:id")
    async freezecategory(
    @Param() params:CategoryIdDto,    
    @UserDecorator() user:HUserDocument,
){
    const category=await this.categoryService.freezecategory(params.id,user)
    return {message:"done",category}
}


//////restorecategory
    @Auth({
        role:[roleType.admin],
        typeToken:TokenTypeEnum.access,
    })
    @Patch("/restore/:id")
    async restorecategory(
    @Param() params:CategoryIdDto,    
    @UserDecorator() user:HUserDocument,
){
    const category=await this.categoryService.restorecategory(params.id,user)
    return {message:"done",category}
}


//////deletecategory
 @Auth({
        role:[roleType.admin],
        typeToken:TokenTypeEnum.access,
    })
@Delete(":id")
    async deletecategory(
    @Param() params:CategoryIdDto,    
){
    const category=await this.categoryService.deletecategory(params.id)
    return {message:"done",category}
}


////getAllcategories
@Get()
async getAllcategories(
    @Query() query:categoryQueryDto
){
    const {currentPage, countDoc, totalPages ,result}=await this.categoryService.getAllcategories(query)
    return {message:"done",currentPage, countDoc, totalPages ,result}
}



}   


