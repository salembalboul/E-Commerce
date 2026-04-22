import { BadRequestException, Injectable} from '@nestjs/common';
import {CouponRepo} from 'src/DB/repositories/coupon.repo'
import {CouponDto} from 'src/module/coupon/coupon.dto'
import type {HUserDocument} from 'src/DB'
import { S3Service } from 'src/common/service/s3.service';
import id from 'zod/v4/locales/id.js';

@Injectable()
export class CouponService {

constructor (
    private readonly couponRepo:CouponRepo,
    private readonly s3Service:S3Service
){}

////createCoupon
async createCoupon(
    body:CouponDto,
    user:HUserDocument,
){
    const {code,amount,fromDate,toDate }= body

 const copounExist= await this.couponRepo.findOne({filter:{
        code
    }})
  if(copounExist){
    throw new BadRequestException("code already exist")
}
const coupon= await this.couponRepo.create({
code,
amount,
fromDate,
toDate,
createdBy:user._id
})
if(!coupon){
    throw new BadRequestException("coupon is not created")
}

return coupon
}
}