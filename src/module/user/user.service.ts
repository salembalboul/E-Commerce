import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import { Types } from 'mongoose';
import { LogInDto, SignUpDto,confirmEmailDto,resendOtpDto} from 'src/module/user/add_user.dto';
import {genderType, otpTypeEnum,  roleType } from 'src/common/enums'
import {generateOTP} from 'src/common/service/email/sendEmail'
import { S3Service } from 'src/common/service/s3.service';
import { TokenService } from 'src/common/service/token.service';
import { UserRepo,OTPRepo} from 'src/DB';
import { GenerateCompare } from 'src/utils';
import type {HUserDocument} from 'src/DB'

@Injectable()
export class UserService {
constructor(
    private readonly userRebo:UserRepo,
    private readonly OTPRebo:OTPRepo,
    private readonly tokenService:TokenService,
    private readonly s3Service:S3Service
){}

private async sendOTPEmail (userId:Types.ObjectId){

  await this.OTPRebo.create({
    code:(await generateOTP()).toString(),
    createdBy:userId,
    type:otpTypeEnum.confirmEmail,
    expireAt:new Date(Date.now()+2*60*1000) 
})
}

async SignUp(body:SignUpDto){
const {fName ,lName,userName ,email,password,age,gender} =body
const userExist=await this.userRebo.findOne({filter:{email}})
    if(userExist){
        throw new BadRequestException('Email already exists')
    }
const user =await this.userRebo.create({
    fName,
    lName,
    userName,
    email,
    password,
    age,
    gender:gender ?(gender as genderType):genderType.male
})
if(!user){
    throw new ForbiddenException('Failed to create user')
}

await this.sendOTPEmail(user as any)
   return user;
}

async resendOtp(body:resendOtpDto){
const {email} =body
const user=await this.userRebo.findOne({
   filter:{
    email,
    confirmed:{$exists:false}},
    options:{
        populate:{
            path:"otp"
        }}
})
       if(!user){
        throw new BadRequestException('email is not found or not confirmed')
    }
    if((user.otp as any).length>0){
        throw new BadRequestException('otp already sent')
    }

await this.sendOTPEmail(user._id)
return {
    message:"otp sent successfully"
}

} 

async confirmEmail(body:confirmEmailDto){
const {email,code}= body;
const user=await this.userRebo.findOne({
   filter:{
    email,
    confirmed:{$exists:false}},
    options:{
        populate:{
            path:"otp"
        }}
})
if(!user){
        throw new BadRequestException('email is not found or not confirmed')
    }
if(! await GenerateCompare(code,(user.otp as any)[0].code )){
    throw new BadRequestException('Invalid code')
}

user.confirmed=true;
await user.save()
await this.OTPRebo.deleteOne({createdBy:user._id})
return {
    message:"email confirmed successfully"
}

}

async logIn(body:LogInDto){
const {email,password}= body;
const user=await this.userRebo.findOne({
   filter:{ email, confirmed:{$exists:true}},})
       
if(!user){
        throw new BadRequestException('email is not found')}

if(! await GenerateCompare(password,user.password)){
    throw new BadRequestException('Invalid password')}

const accessToken=await this.tokenService.GenerateToken({
   payload: {id:user._id,email:user.email},
     options: {
       secret:user.role ===roleType.user?process.env.SECRET_USER_TOKEN:process.env.SECRET_ADMIN_TOKEN,
        expiresIn:"1y"
    }})

const refreshToken= await this.tokenService.GenerateToken({
    payload:{id:user._id,email:user.email},
    options:{
        secret:user.role === roleType.user?process.env.REFRESH_SECRET_USER_TOKEN:process.env.REFRESH_SECRET_ADMIN_TOKEN,
        expiresIn:"1y"
    }})
    return {message:"done",accessToken,refreshToken}
}

async uploadFile(file:Express.Multer.File,user:HUserDocument){
    return await this.s3Service.uploadFile({
        file,
        path:`users/${user._id}`,
    })
}
}


