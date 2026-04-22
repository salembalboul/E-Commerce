import { Body, Controller,Patch,Post,Get, UseInterceptors, UploadedFile, BadRequestException} from '@nestjs/common';
import  { UserService } from './user.service';
import { confirmEmailDto, LogInDto, resendOtpDto,  SignUpDto } from 'src/module/user/add_user.dto';
import {roleType, TokenTypeEnum}  from 'src/common/enums' 
import {UserDecorator} from 'src/common/decorators'
import type {  UserInterface  } from 'src/common';
import { Auth } from 'src/common/decorators/auth.decorator';
import { FileInterceptor } from '@nestjs/platform-express';
import { fileValidation } from 'src/utils';
import { multerCloud } from 'src/utils/multer/multer.cloud';
import { StoreType } from 'src/common';
import type { HUserDocument } from 'src/DB';



@Controller('users')
export class UserController {
constructor(
  private readonly userService:UserService,
){}

@Post("SignUp")
async SignUp(@Body() body:SignUpDto){
   
 return this.userService.SignUp(body)
}

@Post("resendOtp")
async resendOtp(@Body() body:resendOtpDto){
   
 return this.userService.resendOtp(body)
}

@Patch("confirmEmail")
async confirmEmail(@Body() body:confirmEmailDto){

  return this.userService.confirmEmail(body)    
}

@Post("login")
async logIn (@Body() body:LogInDto){
  return this.userService.logIn(body)
}

@Auth()
@Get("profile")
async profile(@UserDecorator() user:UserInterface  ){
  return {message:"done",user} 
}

@Auth({
  role:[roleType.user],
  typeToken:TokenTypeEnum.access,
})
@Post('upload')
@UseInterceptors(FileInterceptor("attachment", multerCloud({fileType:fileValidation.image,storeType:StoreType.memory})))
async uploadFile(@UploadedFile() file: Express.Multer.File,@UserDecorator() user:HUserDocument) {
 if (!file) {
    throw new BadRequestException('No file uploaded. Please send multipart/form-data with field "attachment".');
  }
  const url= await this.userService.uploadFile(file,user) 
 return {message:"done",url}
}



//  @Post("upload")
//  @UseInterceptors(FileInterceptor("attachment",multerLocal({fileTypes:fileValidation.image})))
//  uploadImage(@UploadedFile() file:Express.Multer.File){
//    return {message:"done",file} 
//  }  

// 
} 