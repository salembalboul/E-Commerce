import { IsDateString, IsNotEmpty, IsString, Max, MaxLength, Min, MinLength, Validate } from "class-validator";
import { couponValidator } from "src/common/decorators/coupon.decorator";


export class CouponDto{
     
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(20)
    code:number;

    @IsString()
    @IsNotEmpty()
    @Min(1)
    @Max(100)
    amount:number;

    @IsDateString()
    @IsNotEmpty()
    @Validate(couponValidator)
    fromDate:Date;

    @IsDateString()
    @IsNotEmpty()
    @Validate(couponValidator) 
    toDate:Date;

    }
