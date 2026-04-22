import { Controller, Post, Body, UseInterceptors, UploadedFile, ParseFilePipe, Param, Patch, Delete, Get, Query } from '@nestjs/common';
import { S3Service } from 'src/common';
import { Auth, roleType, TokenTypeEnum, UserDecorator } from 'src/common';
import { fileValidation, multerLocal } from 'src/utils';
import { FileInterceptor } from '@nestjs/platform-express';
import type { HUserDocument } from 'src/DB';
import { subCategoryDto, updatesubCategoryDto,subCategoryIdDto,subCategoryQueryDto } from 'src/module/subCategory/subCategory.dto';
import { subCategoryService } from './subCategory.service';

@Controller('subCategories')
export class subCategoryController {

    constructor(
        private readonly subCategoryService:subCategoryService,
        private readonly s3Service:S3Service
    ){}

//////createsubCategory
    @Auth({
        typeToken:TokenTypeEnum.access,
     
    })
    @UseInterceptors(FileInterceptor('attachment',multerLocal({fileTypes:fileValidation.image})))
    @Post("/create")
    async createsubCategory(
    @Body() subCategoryDto:subCategoryDto,
    @UserDecorator() user:HUserDocument,
    @UploadedFile(ParseFilePipe) file:Express.Multer.File
){
    const subCategory= await this.subCategoryService.createsubCategory(subCategoryDto,user,file)
    return {message:"done",subCategory}
    }


//////updatesubCategory
    @Auth({
        role:[roleType.admin],
        typeToken:TokenTypeEnum.access,
    })
    @Patch("/update/:id")
    async updatesubCategory(
    @Param() params:subCategoryIdDto,    
    @Body() subCategoryDto:updatesubCategoryDto,
    @UserDecorator() user:HUserDocument,
){
    const subCategory=await this.subCategoryService.updatesubCategory(params.id,subCategoryDto,user)
    return {message:"done",subCategoryDto}}


//////updatesubCategoryImage    
@Auth({
        role:[roleType.admin],
        typeToken:TokenTypeEnum.access,
    })
    @Patch("/updateImage/:id")
    @UseInterceptors(FileInterceptor('attachment',multerLocal({fileTypes:fileValidation.image})))
    async updatesubCategoryImage(
    @Param() params:subCategoryIdDto,    
    @UserDecorator() user:HUserDocument,
    @UploadedFile(ParseFilePipe) file:Express.Multer.File
){
    const subCategory=await this.subCategoryService.updatesubCategoryImage(params.id,user,file)
    return {message:"done",subCategory}
    }


//////freezesubCategory
    @Auth({
        role:[roleType.admin],
        typeToken:TokenTypeEnum.access,
    })
    @Patch("/freeze/:id")
    async freezesubCategory(
    @Param() params:subCategoryIdDto,    
    @UserDecorator() user:HUserDocument,
){
    const subCategory=await this.subCategoryService.freezesubCategory(params.id,user)
    return {message:"done",subCategory}
}


//////restoresubCategory
    @Auth({
        role:[roleType.admin],
        typeToken:TokenTypeEnum.access,
    })
    @Patch("/restore/:id")
    async restoresubCategory(
    @Param() params:subCategoryIdDto,    
    @UserDecorator() user:HUserDocument,
){
    const subCategory=await this.subCategoryService.restoresubCategory(params.id,user)
    return {message:"done",subCategory}
}


//////deletesubCategory
 @Auth({
        role:[roleType.admin],
        typeToken:TokenTypeEnum.access,
    })
@Delete(":id")
    async deletesubCategory(
    @Param() params:subCategoryIdDto,    
){
    const subCategory=await this.subCategoryService.deletesubCategory(params.id)
    return {message:"done",subCategory}
}


////getAllsubCategories
@Get()
async getAllsubCategories(
    @Query() query:subCategoryQueryDto
){
    const {currentPage, countDoc, totalPages ,result}=await this.subCategoryService.getAllsubCategories(query)
    return {message:"done",currentPage, countDoc, totalPages ,result}
}



}   


