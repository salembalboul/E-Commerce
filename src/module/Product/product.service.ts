import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import {ProductRepo} from 'src/DB/repositories/Product.repo'
import {IdProductDto, ProductDto, updateProductDto} from 'src/module/Product/product.dto'
import {BrandRepo, CategoryRepo,SubCategoryRepo,UserRepo} from 'src/DB'
import type {HUserDocument } from 'src/DB'
import { S3Service } from 'src/common/service/s3.service';
import { Types } from 'mongoose';

@Injectable()
export class ProductService {

constructor (
    private readonly ProductRepo:ProductRepo,
    private readonly brandRepo:BrandRepo,
    private readonly categoryRepo:CategoryRepo,
    private readonly s3Service:S3Service,
    private readonly subCategoryRepo:SubCategoryRepo,
    private readonly userRepo:UserRepo
){}

////createProduct
async createProduct(
    ProductDto:ProductDto,
    user:HUserDocument,
    files:{mainImage:Express.Multer.File[],subImage:Express.Multer.File[]}){

    let {name,description,category,price,subCategory,quantity,stock,discount,brand}=ProductDto
    const brandExist=await this.brandRepo.findOne({filter:{_id:brand}})

    if(!brandExist){
        throw new NotFoundException('Brand not found')
    }

    const categoryExist=await this.categoryRepo.findOne({filter:{_id:category}})

    if(!categoryExist){
        throw new NotFoundException('Category not found')
    }

    if(stock>quantity){
        throw new BadRequestException("stock must be less than or equal quantity")
    }

    price = price-(price * ((discount ||0) / 100))

    const filePath =files.mainImage[0]
    const filePaths =files.subImage

     const mainImage=await this.s3Service.uploadFile({
      file:filePath,
      path:`categories/${categoryExist.assetFolferId}/products/mainImages`
     })

     const subImages=await this.s3Service.uploadFiles({
      files:filePaths,
      path:`categories/${categoryExist.assetFolferId}/products/subImages`
     })

    const Product=await this.ProductRepo.create({
        name,
        price,
        description,
        category:Types.ObjectId.createFromHexString(category.toString()),
        brand:Types.ObjectId.createFromHexString(brand.toString()),
        subCategory:Types.ObjectId.createFromHexString(subCategory.toString()),
        stock,
        quantity,
        mainImage,
        subImages,
        createdBy:user._id
    })
    
    if(!Product){
        await this.s3Service.deleteFile({
            path:mainImage
        })
        await this.s3Service.deleteFiles({
            urls:subImages
        })
        throw new InternalServerErrorException('Failed to create Product')
    }
    return Product
}
////updateProduct
async upadateProduct(
    body:updateProductDto,
    user:HUserDocument,
    id:IdProductDto
){
    
let {name,description,category,price,subCategory,quantity,stock,discount,brand} =body
  
let product =await this.ProductRepo.findOne({filter:{_id:id}})

if(!product){
    throw new NotFoundException('Product not found')}

if(category){
    const categoryExist=await this.categoryRepo.findOne({filter:{_id:category}})

    if(!categoryExist){
        throw new NotFoundException('Category not found')
    }}
    
if(subCategory){
    const subCategoryExist=await this.subCategoryRepo.findOne({filter:{_id:subCategory}})

    if(!subCategoryExist){
        throw new NotFoundException('SubCategory not found')
    }}

if(brand){
       const brandExist=await this.brandRepo.findOne({filter:{_id:brand}})

        if(!brandExist){
            throw new NotFoundException('Brand not found')
        }
    }
if(price && discount){
    price =price -(price * (discount/100))
}
else if(price){
    price =price-(price *(product.discount||0 /100))
}
else if(discount){
    price =product.price -(product.price * (discount/100))
}

if(stock){
    if(stock>product.quantity){
        throw new BadRequestException("stock must be less than or equal quantity")
    }
}   

product= await this.ProductRepo.findOneAndUpdate(
    {_id:id},
    {
        ...body,
        price,
        discount,
        stock,
        quantity,
    
    }
)

return product
}

////////wishList
async wishList(id:Types.ObjectId,user:HUserDocument)
{
const product = await this.ProductRepo.findOne({filter:{_id:id}})

if(!product){
    throw new BadRequestException("product is not found")
}
let userExist = await this.userRepo.findOneAndUpdate({
filter:{id:user._id,whishList:{$in:true}},
},
{
update:{
    $pull:
    {whishList:id
    }
}
})

if(!userExist){
userExist =await this.userRepo.findOneAndUpdate({
filter:{id:user._id},
},
{
update:{
    $push:
    {whishList:id}}
})
}
return userExist

}


// ////updateProductImage
// async updateProductImage(
//     id:IdProductDto,
//     user:HUserDocument,
//     file:Express.Multer.File){

//     const Product=await this.ProductRepo.findOne({filter:{_id:id,createdBy:user._id}})

//     if(!Product){
//         throw new NotFoundException('Product not found')}

//     const url= await this.s3Service.uploadFile({
//             file,
//             path:`Products`,
//         })

//     Product.mainImage=url

//       const updatedProduct= await this.ProductRepo.findOneAndUpdate({filter:{_id:id}},{update:{mainImage:url}})
//     if(!updatedProduct){
//         await this.s3Service.deleteFile({
//             path:url
//         })
//         throw new InternalServerErrorException('Failed to update Product image')
//     }
//         await this.s3Service.deleteFile({
//             path:Product.mainImage
//         })
//     return updatedProduct
//}

// ////freezeProduct
// async freezeProduct(
//     id:Types.ObjectId,
//     user:HUserDocument)
//     {
//     const Product=await this.ProductRepo.findOneAndUpdate(
//         {filter:{_id:id,deletedAt:{$exists:false}}},
//         {update:{deletedAt:new Date(),updatedBy:user._id}})

//     if(!Product){
//         throw new NotFoundException('Product not found or already deleted')}

//     return Product
// }

// //////restoreProduct
// async restoreProduct(
//     id:Types.ObjectId,
//     user:HUserDocument){
//     const Product=await this.ProductRepo.findOneAndUpdate(
//         {filter:{_id:id,deletedAt:{$exists:true},paranoid:false}},
//         {update:{$unset:{deletedAt:""},restoredAt:new Date(),updatedBy:user._id}})

//     if(!Product){
//         throw new NotFoundException('Product not found or already restored')}

//     return Product
// }

// //////deleteProduct
// async deleteProduct(
//     id:Types.ObjectId,    
// ){
//     const Product =await this.ProductRepo.findOneAndDelete({filter:{_id:id,deletedAt:{$exists:true},paranoid:false}})
//     if(!Product){
//         throw new NotFoundException('Product not found or already deleted')}

//         await this.s3Service.deleteFile({
//             path:Product.image
//         })

//     return Product
// }

// //////getAllProducts
// async getAllProducts(
//     query:queryDto
// ){
// const {page=1,limit=2,search}=query
//     const {currentPage, countDoc, totalPages ,result}=await this.ProductRepo.paginate({
//         filter:{
//             ...(search?{
//                 $or:[
//                     {name:{ $regex:search, options:"i"} },
//                     {slogan:{ $regex:search, options:"i"}}
//                 ] 
//                 }:{})      
//         },
//         query:{page,limit}
//     })
//   return {currentPage, countDoc, totalPages ,result}
// }

}