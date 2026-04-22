import { BadRequestException, CanActivate, ExecutionContext, Injectable } from '@nestjs/common';  
import { TokenService } from '../service';
import { Reflector } from '@nestjs/core';
import { TokenName } from '../decorators';

@Injectable() 
export class AuthenticationGuard implements CanActivate {   
constructor(
    private readonly tokenService: TokenService,
    private readonly reflector:Reflector
){}

async canActivate(context: ExecutionContext): Promise<boolean> {    
        
const typeToken=this.reflector.get(TokenName,context.getHandler())
console.log({type:typeToken})

let req:any
let authorization:string=""
if(context.getType() ==="http"){
    req=context.switchToHttp().getRequest()
    authorization=req.headers.authorization
}
else if(context.getType() ==="ws"){
  req=context.switchToWs().getClient()
  authorization=req.handshake.headers.authorization
   }   
// else if (context.getType() ==="rpc"){
//    }   
try{
const [prefix, token] = authorization?.split(" ") || [];
  if (!prefix || !token) {
  throw new BadRequestException("invalied token")
}
 const signature =await this.tokenService.GetSignature(prefix,typeToken)
  if(!signature){
   throw new BadRequestException("invalied signature")}

const decoded = await this.tokenService.decodedAndFetchUser(token, signature,);
if(!decoded){
  throw new BadRequestException("invalied token decoded")
}

req.user = decoded?.user;
  req.decoded = decoded?.decoded;
  return true;
}

catch(error:any){
  throw new BadRequestException(error.message)
}
}}