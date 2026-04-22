import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types, UpdateQuery } from "mongoose";


@Schema({timestamps:true,toJSON:{virtuals:true},toObject:{virtuals:true}})
export class cartProduct{


    @Prop({required:true,type:Types.ObjectId,ref:"Product"})
    productId:Types.ObjectId;
    
    @Prop({required:true,type:Number})
   quantity:number;

    @Prop({type:Number,required:true})
   finalPrice:number;
} 


@Schema({timestamps:true,toJSON:{virtuals:true},toObject:{virtuals:true}})
export class Cart {

    @Prop({type:[cartProduct]})
    products:cartProduct[]

    @Prop({type:Number})
    subTotal:number;

    @Prop({required:true,type:Types.ObjectId,ref:"User"})
    createdBy:Types.ObjectId;
    
    @Prop({type:Date})
    deletedAt:Date;

    @Prop({type:Date})
    restoredAt:Date;
    
    @Prop({type:Boolean})
    paranoid:boolean;
}

export type HCartDocument=HydratedDocument<Cart>
export const CartSchema=SchemaFactory.createForClass(Cart)

CartSchema.pre('save',async function (next) {
  this.subTotal=this.products.reduce((total,product)=>total+(product.quantity *product.finalPrice),0)
next()
})

CartSchema.pre(['find','findOneAndUpdate','findOne','findOneAndDelete',],async function (next) {
    const {paranoid,...rest}=this.getQuery()
    //console.log(paranoid,rest)
    if(paranoid ===false){
        this.setQuery({...rest,deletedAt:{$exists:true}})
    }
    else{
        this.setQuery({...rest,deletedAt:{$exists:false}})
    }
    next()
})

export const CartModel=MongooseModule.forFeature([{ name: Cart.name,schema:CartSchema }])