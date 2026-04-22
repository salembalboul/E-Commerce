import { PartialType } from "@nestjs/mapped-types";
import { IsMongoId, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, MinLength, Validate } from "class-validator";
import { Types } from "mongoose";
import { Type } from "class-transformer";
import { AtLeastOne, idMongo } from "src/common";

export class subCategoryDto{


    @Validate(idMongo)
    @IsNotEmpty()
    category:Types.ObjectId   
    //  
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

    
    export class subCategoryIdDto{
        @IsMongoId()
        @IsNotEmpty()
        id:Types.ObjectId
    }
    
    @AtLeastOne(['name','slogan'])
    export class updatesubCategoryDto extends PartialType(subCategoryDto){
    }

    export class subCategoryQueryDto{
        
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

    