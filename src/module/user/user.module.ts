import { Module } from "@nestjs/common";
import { OTPModel, OTPRepo, UserModel, UserRepo } from "src/DB";
import { UserService } from "./user.service";
import { JwtService } from "@nestjs/jwt";
import { S3Service, TokenService } from "src/common";
import { UserController } from "./user.controller";


    
@Module({
  imports:[UserModel,OTPModel],
  providers: [UserService,UserRepo,OTPRepo,JwtService,TokenService,S3Service],
  controllers: [UserController],
  
})
  export class UserModule {}
