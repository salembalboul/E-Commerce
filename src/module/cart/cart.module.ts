import { Module } from '@nestjs/common';
import { TokenService } from 'src/common/service/token.service';
import { JwtService } from '@nestjs/jwt';
import { ProductModel, ProductRepo, UserRepo,CartRepo,CartModel,UserModel } from 'src/DB';
import { CartController } from './cart.controller';
import { CartService } from './cart.service';
import { SocketGateway } from '../gateway/socket.gateway';

@Module({
  imports: [UserModel,ProductModel,CartModel],
  controllers: [CartController],
  providers: [CartService,TokenService,ProductRepo,JwtService,UserRepo,CartRepo,SocketGateway]
})
export class CartModule {}
