import { Controller, Post, Body, Param, Delete, Patch } from '@nestjs/common';
import { Auth, UserDecorator } from 'src/common/decorators';
import {roleType, TokenTypeEnum } from 'src/common/enums';
import type { HUserDocument } from 'src/DB';
import { cartDto, IdCartDto, updateQuantityCart } from './cart.dto';
import { CartService } from './cart.service';

@Controller('cart')
export class CartController {

    constructor(
        private readonly cartService:CartService,
    ){}

//////createCart
    @Auth({
        role:[roleType.admin,roleType.user],
        typeToken:TokenTypeEnum.access,
     
    })
    @Post("/create")
    async createCart(
    @Body() CartDto:cartDto,
    @UserDecorator() user:HUserDocument
){
    const Cart= await this.cartService.createCart(CartDto,user)
    return {message:"done",Cart}
    }

//////removeProduct
    @Auth({
        role:[roleType.admin,roleType.user],
        typeToken:TokenTypeEnum.access
    })
    @Delete("/:id")
    async removeProduct(
    @Param() param:IdCartDto,
    @UserDecorator() user:HUserDocument){
    const Cart= await this.cartService.removeProduct(param.id,user)
    return {message:"done",Cart}
    }

//updateQuantityCart    
@Auth({
    role:[roleType.admin,roleType.user],
    typeToken:TokenTypeEnum.access,
})
@Patch(":id")
async upadateCart(
    @Param() param:IdCartDto,
    @UserDecorator() user:HUserDocument,
    @Body() body:updateQuantityCart, 
){

return await this.cartService.upadateQuantityCart(param.id,user,body)
}
 
}   


