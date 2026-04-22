import { Controller, Post, Body, UseInterceptors, ParseFilePipe, UploadedFiles, Param, Patch } from '@nestjs/common';
import { S3Service } from 'src/common/service/s3.service';
import { IdProductDto, ProductDto, updateProductDto } from 'src/module/Product/product.dto';
import { Auth, UserDecorator } from 'src/common/decorators';
import {roleType, TokenTypeEnum } from 'src/common/enums';
import { fileValidation, multerLocal } from 'src/utils';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import type { HUserDocument } from 'src/DB';
import { ProductService } from './product.service';

@Controller('Products')
export class ProductController {

    constructor(
        private readonly productService:ProductService,
        private readonly s3Service:S3Service
    ){}

//////////createProduct
    @Auth({
        role:[roleType.admin],
        typeToken:TokenTypeEnum.access,
     
    })
    @UseInterceptors(FileFieldsInterceptor([
        {name:"mainImage",maxCount:1},
        {name:"subImages",maxCount:5}
    ],multerLocal({fileTypes:fileValidation.image})))
    @Post("/create")
    async createProduct(
    @Body() ProductDto:ProductDto,
    @UserDecorator() user:HUserDocument,
    @UploadedFiles(ParseFilePipe) files:{mainImage:Express.Multer.File[],subImage:Express.Multer.File[]}
){
    const Product= await this.productService.createProduct(ProductDto,user,files)
    return {message:"done",Product}
    }

    
////////upadateProduct
@Auth({
    role:[roleType.admin],
    typeToken:TokenTypeEnum.access,
})
@Patch(":id")
async upadateProduct(
    @Body() body:updateProductDto, 
    @UserDecorator() user:HUserDocument,
    @Param() id:IdProductDto,
){

    const product =await this.productService.upadateProduct(body,user,id)
    return {product}
}


/////////wishList
@Auth({
    role:[roleType.admin],
    typeToken:TokenTypeEnum.access,
})
@Patch("wishList/:id")
async wishList(
    @Param() param:IdProductDto,
    @UserDecorator() user:HUserDocument,
){

    const userExist =await this.productService.wishList(param.id,user)
    return {message:"done",user:userExist}
}

// //////updateProductImage    
// @Auth({
//         role:[roleType.admin],
//         typeToken:TokenTypeEnum.access,
//     })
//     @Patch("/updateImage/:id")
//     @UseInterceptors(FileInterceptor('attachment',multerLocal({fileTypes:fileValidation.image})))
//     async updateProductImage(
//     @Param() id:IdProductDto,    
//     @UserDecorator() user:HUserDocument,
//     @UploadedFile(ParseFilePipe) file:Express.Multer.File
// ){
//     const Product=await this.productService.updateProductImage(id,user,file)
//     return {message:"done",Product}
//     }


// //////freezeProduct
//     @Auth({
//         role:[roleType.admin],
//         typeToken:TokenTypeEnum.access,
//     })
//     @Patch("/freeze/:id")
//     async freezeProduct(
//     @Param() params:IdDto,    
//     @UserDecorator() user:HUserDocument,
// ){
//     const Product=await this.ProductService.freezeProduct(params.id,user)
//     return {message:"done",Product}
// }


// //////restoreProduct
//     @Auth({
//         role:[roleType.admin],
//         typeToken:TokenTypeEnum.access,
//     })
//     @Patch("/restore/:id")
//     async restoreProduct(
//     @Param() params:IdDto,    
//     @UserDecorator() user:HUserDocument,
// ){
//     const Product=await this.ProductService.restoreProduct(params.id,user)
//     return {message:"done",Product}
// }


// //////deleteProduct
//  @Auth({
//         role:[roleType.admin],
//         typeToken:TokenTypeEnum.access,
//     })
// @Delete(":id")
//     async deleteProduct(
//     @Param() params:IdDto,    
// ){
//     const Product=await this.ProductService.deleteProduct(params.id)
//     return {message:"done",Product}
// }


// ////getAllProducts
// @Get()
// async getAllProducts(
//     @Query() query:queryDto
// ){
//     const {currentPage, countDoc, totalPages ,result}=await this.ProductService.getAllProducts(query)
//     return {message:"done",currentPage, countDoc, totalPages ,result}
// }



}   


