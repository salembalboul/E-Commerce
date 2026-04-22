import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";


@Schema({timestamps:true,toJSON:{virtuals:true},toObject:{virtuals:true}})
export class Coupon {
    @Prop({required:true,unique:true,trim:true,type:Number,minLength:3,maxLength:20,lowercase:true})   
    code:number
    
    @Prop({required:true,type:Number})
    amount:number
    
    @Prop({required:true,type:Date})
    fromDate:Date

    @Prop({required:true,type:Date})
    toDate:Date
    
    @Prop({type:[{type:Types.ObjectId,ref:"User"}]})
    usedBy:Types.ObjectId[];

    @Prop({required:true,type:Types.ObjectId,ref:"User"})
    createdBy:Types.ObjectId;
    
    @Prop({type:Date})
    deletedAt:Date;

    @Prop({type:Date})
    restoredAt:Date;

}

export type HCouponDocument=HydratedDocument<Coupon>
export const CouponSchema=SchemaFactory.createForClass(Coupon)

CouponSchema.pre(['find','findOneAndUpdate','findOne','findOneAndDelete',],async function (next) {
    const {paranoid,...rest}=this.getQuery()
   // console.log(paranoid,rest)
    if(paranoid ===false){
        this.setQuery({...rest,deletedAt:{$exists:true}})
    }
    else{
        this.setQuery({...rest,deletedAt:{$exists:false}})
    }
    next()
})

export const CouponModel=MongooseModule.forFeature([{ name: Coupon.name,schema:CouponSchema }])