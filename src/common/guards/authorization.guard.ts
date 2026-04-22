import { BadRequestException, CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common"
import { Reflector } from "@nestjs/core"
import { roleType } from "../enums"
import { RoleName } from "../decorators"


@Injectable() 
export class AuthorizationGuard implements CanActivate {   
constructor(
    private readonly reflector:Reflector
){}

async canActivate(context: ExecutionContext): Promise<boolean> {    
try{        
let req:any
let authorization:string=""

if(context.getType() ==="http"){
    req=context.switchToHttp().getRequest()
}
else if(context.getType() ==="ws"){
  req=context.switchToWs().getClient()
   }

const access_roles:roleType[]=this.reflector.get(RoleName,context.getHandler())

if(!access_roles.includes(req.user.role)){
    throw new UnauthorizedException()
}
return true
}
catch(error:any){
  throw new BadRequestException(error.message)
}
}}

// import { BadRequestException, CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common"
// import { Reflector } from "@nestjs/core"
// import { roleType } from "../enums"
// import { RoleName } from "../decorators"


// @Injectable() 
// export class AuthorizationGuard implements CanActivate {   
// constructor(
//     private readonly reflector:Reflector
// ){}

// async canActivate(context: ExecutionContext): Promise<boolean> {    
// try{        
// const req=context.switchToHttp().getRequest() 
// const access_roles:roleType[]=this.reflector.get(RoleName,context.getHandler())

// if(!access_roles.includes(req.user.role)){
//     throw new UnauthorizedException()
// }
// return true
// }
// catch(error:any){
//   throw new BadRequestException(error.message)
// }
// }}
