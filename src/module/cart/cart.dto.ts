import { IsMongoId, IsNotEmpty, IsNumber } from "class-validator";
import { Types } from "mongoose";
import { Type } from "class-transformer";


export class updateQuantityCart {

@IsNumber()
@IsNotEmpty()
@Type(()=>Number)
quantity:number

}

export class cartDto extends updateQuantityCart {
     
@IsMongoId()
@IsNotEmpty()
productId:Types.ObjectId;

}

    
export class IdCartDto{
@IsMongoId()
@IsNotEmpty()
id:Types.ObjectId
}
    