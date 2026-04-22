import { JwtPayload } from 'jsonwebtoken';
import { JwtService, JwtSignOptions, JwtVerifyOptions } from '@nestjs/jwt';
import { BadRequestException, Injectable } from '@nestjs/common';
import { TokenTypeEnum } from '../enums/token.enum.js';
import { UserRepo } from 'src/DB/repositories/user.repo';

@Injectable()
export class TokenService {

    constructor(
        private readonly userRepo:UserRepo,
        private readonly jwtService:JwtService  
    ){}

GenerateToken =async ({payload,options} :{ 
payload: object ; options?: JwtSignOptions}):Promise<string>=>{

 return this.jwtService.signAsync(payload,options) 
}

VerifyToken =async({token,options}: {token:string,options:JwtVerifyOptions}):Promise<JwtPayload> =>{

    return this.jwtService.verifyAsync(token,options)
}
 
GetSignature = async(prefix:string,tokenType:TokenTypeEnum = TokenTypeEnum.access)=>{

  if(tokenType===TokenTypeEnum.access){
if (prefix === process.env.BEARER_USER) {
    return process.env.SECRET_USER_TOKEN;
  } 
  else if (prefix === process.env.BEARER_ADMIN) {
    return  process.env.SECRET_ADMIN_TOKEN;
  }
  else{
    return null
  }
}

if(tokenType===TokenTypeEnum.refresh){
if (prefix === process.env.BEARER_USER) {
    return process.env.REFRESH_SECRET_USER_TOKEN;
  } 
  else if (prefix === process.env.BEARER_ADMIN) {
    return  process.env.REFRESH_SECRET_ADMIN_TOKEN;
  }
  else{
    return null}
}
return null
}

decodedAndFetchUser= async(token:string,signature:string)=>{

 const decoded = await this.VerifyToken({ token, options:{secret:signature} });
    // console.log("decoded",decoded)
  if (!decoded) {
    throw new BadRequestException("invalid token"); }

 const user = await this.userRepo.findOne({ filter:{email: decoded?.email} })
  //console.log("user",user)
 if (!user) {
    throw new BadRequestException("user is not exist");}

if(!user?.confirmed ){
throw new BadRequestException("email is not confirmed")}

// if(await _revokeToken.findOneUser({tokenId:decoded?.jti!})){
//   throw new BadRequestException("token is revoked , please log in again",400)
// }
// if(user?.changeCredentials! > new Date(decoded.iat! * 1000)){
//   throw new BadRequestException("email is logged out ")
// }

return {decoded,user};
}

}


