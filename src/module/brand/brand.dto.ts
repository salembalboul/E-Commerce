import { PartialType } from "@nestjs/mapped-types";
import { Type } from "class-transformer";
import { IsMongoId, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, MinLength } from "class-validator";
import { Types } from "mongoose";
import { AtLeastOne } from "src/common";

export class BrandDto{
     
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
    }

    
    export class IdDto{
        @IsMongoId()
        @IsNotEmpty()
        id:Types.ObjectId
    }
    
    @AtLeastOne(['name','slogan'])
    export class updateBrandDto extends PartialType(BrandDto){
    }

    export class queryDto{
        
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

    