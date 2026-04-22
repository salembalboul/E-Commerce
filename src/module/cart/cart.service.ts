import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import {ProductRepo,CartRepo} from 'src/DB'
import type {HUserDocument} from 'src/DB'
import { cartDto, updateQuantityCart } from './cart.dto';
import { Types } from 'mongoose';
import { SocketGateway } from '../gateway/socket.gateway';

@Injectable()
export class CartService {

constructor (
    private readonly CartRepo:CartRepo,
    private readonly productRepo:ProductRepo,
    private readonly socketGateway:SocketGateway

){}

////createCart
async createCart(
    CartDto:cartDto,
    user:HUserDocument,
   ){
const {productId,quantity}=CartDto
    
const product=await this.productRepo.findOne({
    filter:{
        _id:productId,
        stock:{$gte:quantity}
    }
}) 

if(!product){
    throw new NotFoundException('Product not found')}

 const cart= await this.CartRepo.findOne({
    filter:{createdBy:user._id}})   

    if(!cart){
    const newCart= await this.CartRepo.create({
        products:[{
            productId,
            quantity,
            finalPrice:product.price
        }]})
        return newCart
}

const productCard= cart.products.find((product)=>product.productId.toString()===productId.toString())

if(productCard){
    throw new BadRequestException("product already in cart")
}
cart.products.push({
    productId,
    quantity,
    finalPrice:product.price
})

this.socketGateway.handelProductQuantityChange(productId,quantity)

await cart.save()
return cart 
}
///////removeProduct
async removeProduct(
    id:Types.ObjectId,
    user:HUserDocument){
const product=await this.productRepo.findOne({
    filter:{
        _id:id
    }
    })
    if(!product){
        throw new NotFoundException('Product not found')
    }
    const cart = await this.CartRepo.findOne({
     filter:{
        createdBy:user._id,
        products:{$elemMatch:{productId:id}}
     }
    })
    if(!cart){
        throw new NotFoundException('Cart not found')
    }
    cart.products = cart.products.filter((product)=>product.productId.toString()!==id.toString())

    await cart.save()
    return cart

}

///////updateQuantitycart
async upadateQuantityCart(
    id:Types.ObjectId,
    user:HUserDocument,
    body:updateQuantityCart
){

const {quantity} =body

    const cart = await this.CartRepo.findOne({
     filter:{
        createdBy:user._id,
        products:{$elemMatch:{productId:id}}
     }
    })
    if(!cart){
        throw new NotFoundException('Cart not found')
    }
     cart.products.find((product)=>{
        if(product.productId.toString()===id.toString()){
            product.quantity=quantity
            return product
        }
     })

    await cart.save()
    return cart
}


// async upadateCart(
//     body:updateCartDto,
//     user:HUserDocument,
//     id:IdCartDto
// ){
    
// let {name,description,category,price,subCategory,quantity,stock,discount,brand} =body
  
// let Cart =await this.CartRepo.findOne({filter:{_id:id}})

// if(!Cart){
//     throw new NotFoundException('Cart not found')}

// if(category){
//     const categoryExist=await this.categoryRepo.findOne({filter:{_id:category}})

//     if(!categoryExist){
//         throw new NotFoundException('Category not found')
//     }}
    
// if(subCategory){
//     const subCategoryExist=await this.subCategoryRepo.findOne({filter:{_id:subCategory}})

//     if(!subCategoryExist){
//         throw new NotFoundException('SubCategory not found')
//     }}

// if(brand){
//        const brandExist=await this.brandRepo.findOne({filter:{_id:brand}})

//         if(!brandExist){
//             throw new NotFoundException('Brand not found')
//         }
//     }
// if(price && discount){
//     price =price -(price * (discount/100))
// }
// else if(price){
//     price =price-(price *(Cart.discount||0 /100))
// }
// else if(discount){
//     price =Cart.price -(Cart.price * (discount/100))
// }

// if(stock){
//     if(stock>Cart.quantity){
//         throw new BadRequestException("stock must be less than or equal quantity")
//     }
// }   

// Cart= await this.CartRepo.findOneAndUpdate(
//     {_id:id},
//     {
//         ...body,
//         price,
//         discount,
//         stock,
//         quantity,
    
//     }
// )

// return Cart
// }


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