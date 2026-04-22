import {  IsEnum, IsMongoId, IsNotEmpty, IsOptional, IsString  } from "class-validator";
import { Types } from "mongoose";
import { paymentMethodEnum } from "src/common/enums/order.enum";

export class orderDto {
    
    @IsString()
    @IsNotEmpty()
    phone:string;

    @IsString()
    @IsNotEmpty()
    address:string;

    @IsEnum(paymentMethodEnum)
    paymentMethod:paymentMethodEnum;
    
    @IsString()
    @IsOptional()
    couponCode?:string;
    
}

export class paramDto {
 
@IsMongoId()
@IsNotEmpty()
id:Types.ObjectId
 
}

