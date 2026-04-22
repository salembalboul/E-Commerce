import { Module } from '@nestjs/common';
import { CouponController } from './coupon.controller';
import { CouponService } from './coupon.service';
import { CouponModel } from 'src/DB/models/coupon.model';
import { UserModel } from 'src/DB/models/user.model';
import { TokenService } from 'src/common/service/token.service';
import { S3Service } from 'src/common/service/s3.service';
import { CouponRepo } from 'src/DB/repositories/coupon.repo';
import { JwtService } from '@nestjs/jwt';
import { UserRepo } from 'src/DB';

@Module({
  imports: [UserModel,CouponModel],
  controllers: [CouponController],
  providers: [CouponService,TokenService,S3Service,CouponRepo,JwtService,UserRepo]
})
export class CouponModule {}
