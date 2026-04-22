import { Controller, Post, Body, UseInterceptors, UploadedFile, ParseFilePipe, Param, Patch, Delete, Get, Query } from '@nestjs/common';
import { BrandService } from './brand.service';
import { S3Service } from 'src/common/service/s3.service';
import { Auth, roleType, TokenTypeEnum, UserDecorator } from 'src/common';
import { fileValidation, multerLocal } from 'src/utils';
import { FileInterceptor } from '@nestjs/platform-express';
import { BrandDto, IdDto, queryDto, updateBrandDto } from 'src/module/brand/brand.dto';
import type { HUserDocument } from 'src/DB';

@Controller('brands')
export class BrandController {

    constructor(
        private readonly brandService:BrandService,
        private readonly s3Service:S3Service
    ){} 

//////createBrand
    @Auth({
        typeToken:TokenTypeEnum.access,
     
    })
    @UseInterceptors(FileInterceptor('attachment',multerLocal({fileTypes:fileValidation.image})))
    @Post("/create")
    async createBrand(
    @Body() brandDto:BrandDto,
    @UserDecorator() user:HUserDocument,
    @UploadedFile(ParseFilePipe) file:Express.Multer.File
){
    const brand= await this.brandService.createBrand(brandDto,user,file)
    return {message:"done",brand}
    }


//////updateBrand
    @Auth({
        role:[roleType.admin],
        typeToken:TokenTypeEnum.access,
    })
    @Patch("/update/:id")
    async updateBrand(
    @Param() params:IdDto,    
    @Body() brandDto:updateBrandDto,
    @UserDecorator() user:HUserDocument,
){
    const brand=await this.brandService.updateBrand(params.id,brandDto,user)
    return {message:"done",brandDto}}


//////updateBrandImage    
@Auth({
        role:[roleType.admin],
        typeToken:TokenTypeEnum.access,
    })
    @Patch("/updateImage/:id")
    @UseInterceptors(FileInterceptor('attachment',multerLocal({fileTypes:fileValidation.image})))
    async updateBrandImage(
    @Param() params:IdDto,    
    @UserDecorator() user:HUserDocument,
    @UploadedFile(ParseFilePipe) file:Express.Multer.File
){
    const brand=await this.brandService.updateBrandImage(params.id,user,file)
    return {message:"done",brand}
    }


//////freezeBrand
    @Auth({
        role:[roleType.admin],
        typeToken:TokenTypeEnum.access,
    })
    @Patch("/freeze/:id")
    async freezeBrand(
    @Param() params:IdDto,    
    @UserDecorator() user:HUserDocument,
){
    const brand=await this.brandService.freezeBrand(params.id,user)
    return {message:"done",brand}
}


//////restoreBrand
    @Auth({
        role:[roleType.admin],
        typeToken:TokenTypeEnum.access,
    })
    @Patch("/restore/:id")
    async restoreBrand(
    @Param() params:IdDto,    
    @UserDecorator() user:HUserDocument,
){
    const brand=await this.brandService.restoreBrand(params.id,user)
    return {message:"done",brand}
}


//////deleteBrand
 @Auth({
        role:[roleType.admin],
        typeToken:TokenTypeEnum.access,
    })
@Delete(":id")
    async deleteBrand(
    @Param() params:IdDto,    
){
    const brand=await this.brandService.deleteBrand(params.id)
    return {message:"done",brand}
}


////getAllBrands
@Get()
async getAllBrands(
    @Query() query:queryDto
){
    const {currentPage, countDoc, totalPages ,result}=await this.brandService.getAllBrands(query)
    return {message:"done",currentPage, countDoc, totalPages ,result}
}



}   


