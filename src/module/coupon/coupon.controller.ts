import { Controller, Post, Body} from '@nestjs/common';
import { CouponService } from './coupon.service';
import { S3Service } from 'src/common/service/s3.service';
import { Auth,TokenTypeEnum, UserDecorator } from 'src/common';
import { CouponDto } from 'src/module/coupon/coupon.dto';
import type { HUserDocument } from 'src/DB';

@Controller('coupon')
export class CouponController {

    constructor(
        private readonly couponService:CouponService,
        private readonly s3Service:S3Service
    ){} 

//////createCoupon
    @Auth({
        typeToken:TokenTypeEnum.access,
     
    })
    @Post("/create")
    async createCoupon(
    @Body() CouponDto:CouponDto,
    @UserDecorator() user:HUserDocument,
){
    const Coupon= await this.couponService.createCoupon(CouponDto,user)
    return {message:"done",Coupon}
    }


}