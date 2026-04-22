import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types, UpdateQuery } from "mongoose";
import { orderStatusEnum, paymentMethodEnum } from "src/common/enums/order.enum";


@Schema({timestamps:true,toJSON:{virtuals:true},toObject:{virtuals:true}})
export class Order {


    @Prop({ required:true,type:Types.ObjectId,ref:"User" })
    userId:Types.ObjectId;

    @Prop({ required:true,type:Types.ObjectId,ref:'Cart' })
    cart:Types.ObjectId;

    @Prop({ required:true,type:Types.ObjectId,ref:'Coupon' })
    coupon:Types.ObjectId;

    @Prop({required:true,type:Number})
    totalPrice:number;

    @Prop({required:true,type:String })
    address:string

    @Prop({required:true,type:String })
    phone:string

    @Prop({type:String,required:true,enum:paymentMethodEnum })
    paymentMethod:paymentMethodEnum

    @Prop({type:String,required:true,enum:orderStatusEnum })
    status:orderStatusEnum

    @Prop({type:Date,default:Date.now()+3 *24 *60 *60 *1000})
    arrivesAt:Date

    @Prop({type:String})
    paymentIntent:string

    
    
    @Prop({type:
{
paidAt:Date,
deliveredAt:Date,
deliveredBy:{type:Types.ObjectId,ref:"User"},
cancelledAt:Date,
cancelledBy:{type:Types.ObjectId,ref:"User"},
refundedAt:Date,
refundedBy:{type:Types.ObjectId,ref:"User"},
}
})
    orderChanges:object;
}

export type HOrderDocument=HydratedDocument<Order>
export const OrderSchema=SchemaFactory.createForClass(Order)

export const OrderModel=MongooseModule.forFeature([{ 
    name: Order.name,
    schema:OrderSchema }])