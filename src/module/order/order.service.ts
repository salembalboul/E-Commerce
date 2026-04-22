import { BadRequestException, Injectable } from '@nestjs/common';
import {ProductRepo,OrderRepo,CouponRepo, CartRepo} from 'src/DB'
import type {HUserDocument } from 'src/DB'
import { orderDto } from './order.dto';
import { orderStatusEnum, paymentMethodEnum } from 'src/common/enums/order.enum';
import { Types } from 'mongoose';
import { StripeService } from 'src/common/service/stripe.service';

@Injectable()
export class OrderService {

constructor (
    private readonly OrderRepo:OrderRepo,
    private readonly productRepo:ProductRepo,
    private readonly couponRepo:CouponRepo,
    private readonly cartRepo:CartRepo,
    private readonly stripeService:StripeService

){}

////createOrder
async createOrder(
    body:orderDto,
    user:HUserDocument,
   ){
const {phone,address,paymentMethod,couponCode}=body

let coupon :any
if(couponCode){
     coupon= await this.couponRepo.findOne({
        filter:{
            code:couponCode,
            usedBy:{$ne:[user._id]}
        }
    })
    if(!coupon){
        throw new BadRequestException("Invalid coupon code")
    }
}

const cart= await this.cartRepo.findOne({filter:{createdBy:user._id,}})

if(!cart || cart.products.length===0){
    throw new BadRequestException("cart not found")
}
for(const product of cart.products){
    const productData=await this.productRepo.findOne({
        filter:
        {
        _id:product.productId,
        stock:{$gte:product.quantity} }
    })
if(!productData){
    throw new BadRequestException("Invalid product")
}
}

const order= await this.OrderRepo.create({
  userId:user._id,
  cart:cart._id,
  coupon:couponCode?coupon._id :undefined,
  totalPrice:couponCode? cart.subTotal - (cart.subTotal * (coupon.discount/100)):cart.subTotal,
  address, 
  phone,
  paymentMethod,
  status:paymentMethod===paymentMethodEnum.CASH?orderStatusEnum.PLACED:orderStatusEnum.PENDING,
})

for(const product of cart.products){
   await this.productRepo.findOneAndUpdate(
        {filter:{_id:product.productId}},
        {update:{$inc:{stock:-product.quantity}}}
    )

}
if(coupon){
    await this.couponRepo.findOneAndUpdate(
        {filter:{_id:coupon._id}},
        {update:{usedBy:{$push:user._id} } }
    )
}

if(paymentMethod==paymentMethodEnum.CASH){
    await this.cartRepo.findOneAndUpdate({
        filter:{
            _id:cart._id
        }},
        {update:{
            products:[]
        }
    })
}

return order

}

///paymentWithStripe
async paymentWithStripe(
    id:Types.ObjectId,
    user:HUserDocument
){
    const order=await this.OrderRepo.findOne({
        filter:{_id:id,status:orderStatusEnum.PENDING }, 
    options:{
        populate:[
            {
            path:"cart",
            populate:[{
                path:"products.productId"
            }]
            },
            {
                path:"coupon"
            }
        ]
    } })
    if(!order ||order.cart["products"].length===0){
        throw new BadRequestException("order not found")
    }

    let coupon:any
if(order.coupon){
     coupon=await this.stripeService.createCoupon({
        percent_off:(order.coupon as any).amount
     })

    if(!coupon){
        throw new BadRequestException("Invalid coupon")
    }
}

const {url}=await this.stripeService.createCheckoutSession({
    customer_email:user.email,
    metadata:{orderId:order._id.toString()},
    line_items:order.cart["products"].map( (product:any) => ({
     price_data:{
         currency:"egp",
         product_data:{
        name:product.productId.name
        },
        unit_amount:product.finalPrice * 100,
         },
         quantity:product.quantity  
    })),
    discounts:coupon?[{coupon:coupon.id}]:[],       
})  

return {url}
}
//////webhook
async webhook(
    body:any
){
    const orderId=body.data.object.metadata.orderId
    const order=await this.OrderRepo.findOneAndUpdate(
        {filter:{_id:orderId}}
    ,{update:{
        status:orderStatusEnum.PAID,
        orderchanges:{
            paidAt:new Date()
        },
        paymentIntent:body.data.object.payment_intent
    } 
     })
     return order
}

/////////refundedOrder
async refundedOrder(
    id:Types.ObjectId,
    user:HUserDocument
){
    let order=await this.OrderRepo.findOneAndUpdate(
    {filter:{
        _id:id,
        status:orderStatusEnum.PENDING,orderstatus:orderStatusEnum.PLACED
    }  },
    {update:{
            status:orderStatusEnum.CANCELLED,
            orderchanges:{
                cancelledAt:new Date(),
                cancelledBy:user._id
            }
        }})
    if(!order){
        throw new BadRequestException("order not found")
    }

    if(order.paymentMethod == paymentMethodEnum.CARD){
     await this.stripeService.createRefundPayment({
        payment_intent:order.paymentIntent
     })
     order=await this.OrderRepo.findOneAndUpdate(
    {filter:{
        _id:id,}
      },
    {update:{
            status:orderStatusEnum.REFUNDED,
            orderchanges:{
                refundedAt:new Date(),
                refundedBy:user._id
            }
        }})
    }

    return order
}

}
    
