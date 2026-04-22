import { Controller, Post, Body, Param, Delete, Patch } from '@nestjs/common';
import { Auth, UserDecorator } from 'src/common/decorators';
import {roleType, TokenTypeEnum } from 'src/common/enums';
import type { HUserDocument } from 'src/DB';
import { orderDto, paramDto } from './order.dto';
import { OrderService } from './order.service';

@Controller('order')
export class OrderController {

    constructor(    
        private readonly orderService:OrderService,
    ){}

//////createOrder
    @Auth({
        role:[roleType.admin,roleType.user],
        typeToken:TokenTypeEnum.access,
     
    })
    @Post("/create")
    async createOrder(
    @Body() body:orderDto,
    @UserDecorator() user:HUserDocument
){
    return await this.orderService.createOrder(body,user) 
    }
//////paymentWithStripe
    @Auth({
        role:[roleType.admin,roleType.user],
        typeToken:TokenTypeEnum.access,
     
    })
    @Post("/stripe/:id")
    async paymentWithStripe(
    @Param() params:paramDto,
    @UserDecorator() user:HUserDocument
){
    return await this.orderService.paymentWithStripe(params.id,user) 
    }

//////webhook
    @Post("/webhook")
    async webhook(
    @Body() body:any,
    
){
    return await this.orderService.webhook(body) 
    }

//////////ٌRefunded
@Auth({
        role:[roleType.admin],
    })
@Patch("/:id")
async refundedOrder(
    @Param() params:paramDto,
    @UserDecorator() user:HUserDocument
){
    return await this.orderService.refundedOrder(params.id,user) 
}
    
 }