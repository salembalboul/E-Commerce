import { Module } from '@nestjs/common';
import { TokenService } from 'src/common/service/token.service';
import { JwtService } from '@nestjs/jwt';
import { ProductModel, ProductRepo, UserRepo,CartRepo,CartModel,UserModel, CouponRepo,CouponModel, OrderModel,OrderRepo } from 'src/DB';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { StripeService } from 'src/common/service/stripe.service';

@Module({
  imports: [UserModel,ProductModel,CartModel,CouponModel,OrderModel],
  controllers: [OrderController],
  providers: [OrderService,TokenService,ProductRepo,JwtService,UserRepo,CartRepo,CouponRepo,OrderRepo,StripeService]
})
export class OrderModule {}
