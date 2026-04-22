import { PartialType } from "@nestjs/mapped-types";
import { IsMongoId, IsNotEmpty, IsNumber, IsString, Max, MaxLength, Min, MinLength } from "class-validator";
import { Types } from "mongoose";
import { Type } from "class-transformer";
import { AtLeastOne } from "src/common";

    export class ProductDto{
     
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(50)
    name:string;

    @IsString()
    @IsNotEmpty()
    @MinLength(50)
    @MaxLength(10000)
    description:string;

    @IsNumber()
    @IsNotEmpty()
    @Type(()=>Number)
    price:number

    // @IsNumber()
    // @IsNotEmpty()
    // rateNum:number

    // @IsNumber()
    // @IsNotEmpty()
    // rateAvg:number

    @IsNumber()
    @IsNotEmpty()
    @Min(1)
    @Max(100)
    discount:number

    @IsNumber()
    @IsNotEmpty()
    @Min(1)
    @Type(()=>Number)
    stock:number

    @IsNumber()
    @IsNotEmpty()
    @Min(1)
    @Type(()=>Number)
    quantity:number

    @IsMongoId()
    @IsNotEmpty()
    category:Types.ObjectId

    @IsMongoId()
    @IsNotEmpty()
    subCategory:Types.ObjectId

    @IsMongoId()
    @IsNotEmpty()
    brand:Types.ObjectId

    // @IsString()
    // @IsNotEmpty()
    // mainImage:string

    // @IsString()
    // @IsNotEmpty()
    // subImages:string[]

}

    
    export class IdProductDto{
        @IsMongoId()
        @IsNotEmpty()
        id:Types.ObjectId
    }
    
    @AtLeastOne(['name','description','price','discount','stock','quantity','category','subCategory','brand'])
    export class updateProductDto extends PartialType(ProductDto){
    }

    // export class queryDto{
        
    //     @IsOptional()
    //     @IsNumber()
    //     page?:number 
        
    //     @IsOptional()
    //     @IsNumber()
    //     @Type(()=> Number)
    //     limit?:number

    //     @IsString()
    //     @IsOptional()
    //     search?:string
    // }

    