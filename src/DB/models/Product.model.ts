import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types, UpdateQuery } from "mongoose";
import slugify from "slugify"        


@Schema({timestamps:true,toJSON:{virtuals:true},toObject:{virtuals:true}})
export class Product {
    @Prop({required:true,type:String,minlength:3,maxlength:500,trim:true})
    name:string;

    @Prop({type:String,default:function(){return slugify(this.name,{replacement:"-",lower:true,trim:true})}})
    slug:string;
    
    @Prop({type:Number,})
    price:number;

    @Prop({type:String,minLength:10,maxLength:10000})
    description:string;

    @Prop({required:true,type:String})
    mainImage:string;
    
    @Prop({type:[String]})
    subImages:string[];

    @Prop({type:Number})
    rateAvg:number
    
    @Prop({type:Number})
    rateNum:number

    @Prop({type:Types.ObjectId,required:true,ref:"Brand"})
    brand:Types.ObjectId

    @Prop({type:Types.ObjectId,required:true,ref:"Category"})
    category:Types.ObjectId;    
    
    @Prop({type:Types.ObjectId,required:true,ref:"SubCategory"})
    subCategory:Types.ObjectId;

    @Prop({required:true,type:Number,min:1})
    quantity:number;

    @Prop({required:true,type:Number})
    stock:number
    
    @Prop({required:true,type:Number,min:1,max:100})
    discount:number

    @Prop({required:true,type:Types.ObjectId,ref:"User"})
    createdBy:Types.ObjectId;

    @Prop({type:Types.ObjectId,ref:"User"})
    updatedBy:Types.ObjectId;
    
    @Prop({type:Date})
    deletedAt:Date;

    @Prop({type:Date})
    restoredAt:Date;
    
    @Prop({required:true,type:Date})
    updatedAt:Date;

    @Prop({type:Boolean})
    paranoid:boolean;
}

export type HProductDocument=HydratedDocument<Product>
export const ProductSchema=SchemaFactory.createForClass(Product)

ProductSchema.pre(['updateOne','findOneAndUpdate'],async function (next) {
 const update = this.getUpdate() as UpdateQuery<Product>
 if(update.name){
    update.slug=slugify(update.name,{replacement:"-",lower:true,trim:true})
 }
next()
})

ProductSchema.pre(['find','findOneAndUpdate','findOne','findOneAndDelete',],async function (next) {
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

export const ProductModel=MongooseModule.forFeature([{ name: Product.name,schema:ProductSchema }])