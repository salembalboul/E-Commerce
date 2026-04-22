import { Module } from '@nestjs/common';
import { BrandController } from './brand.controller';
import { BrandService } from './brand.service';
import { BrandModel } from 'src/DB/models/brand.model';
import { UserModel } from 'src/DB/models/user.model';
import { TokenService } from 'src/common/service/token.service';
import { S3Service } from 'src/common/service/s3.service';
import { BrandRepo } from 'src/DB/repositories/brand.repo';
import { JwtService } from '@nestjs/jwt';
import { UserRepo } from 'src/DB';

@Module({
  imports: [UserModel,BrandModel],
  controllers: [BrandController],
  providers: [BrandService,TokenService,S3Service,BrandRepo,JwtService,UserRepo]
})
export class BrandModule {}
