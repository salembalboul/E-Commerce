import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './module/user/user.module';
import { MongooseModule } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import { S3Service } from './common/service/s3.service';
import { BrandModule } from './module/brand/brand.module';
import { CategoryModule } from './module/category/category.module';
import { subCategoryModule } from './module/subCategory/subCategory.module';
import { ProductModule } from './module/Product/product.module';
import { CartModule } from './module/cart/cart.module';
import { CouponModule } from './module/coupon/coupon.module';
import { OrderModule } from './module/order/order.module';
import { GatewayModule } from './module/gateway/gateway.module';
  @Module({
    imports: [
  
    ConfigModule.forRoot( {envFilePath: 'config/.env', isGlobal: true,} ),
    MongooseModule.forRoot(process.env.MONGO_URI as string,
      {
    onConnectionCreate: (connection: Connection) => {
      connection.on('connected', () => console.log(`DB connected successfully ${process.env.MONGO_URI}`));
      return connection;
    }}
    ),
      GatewayModule,
      UserModule,
      BrandModule,
      CategoryModule,
      subCategoryModule,
      ProductModule,   
      CartModule,
      CouponModule,
      OrderModule  

  ],
    
    controllers: [AppController],
    providers: [AppService,S3Service]
  })
  export class AppModule {}

