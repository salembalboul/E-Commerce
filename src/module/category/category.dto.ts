import { PartialType } from "@nestjs/mapped-types";
import { IsMongoId, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, MinLength, Validate } from "class-validator";
import { Types } from "mongoose";
import { Type } from "class-transformer";
import { AtLeastOne, idMongo } from "src/common";

    export class categoryDto{
     
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(50)
    name:string;

    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(20)
    slogan:string;

    @Validate(idMongo)
    @IsOptional()
    brands:Types.ObjectId[]
    }

    
    export class CategoryIdDto{
        @IsMongoId()
        @IsNotEmpty()
        id:Types.ObjectId
    }
    
    @AtLeastOne(['name','slogan'])
    export class updatecategoryDto extends PartialType(categoryDto){
    }

    export class categoryQueryDto{
        
        @IsOptional()
        @IsNumber()
        page?:number 
        
        @IsOptional()
        @IsNumber()
        @Type(()=> Number)
        limit?:number

        @IsString()
        @IsOptional()
        search?:string
    }

    