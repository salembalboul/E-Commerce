// import { BadRequestException, Injectable, NestMiddleware } from '@nestjs/common';
// import {  Response, NextFunction } from 'express';
// import { UserInterface } from '../interfaces/user.interface';
// import { TokenService } from '../service';
// import { TokenTypeEnum } from '../enums';


// export const tokenType =(typeToken:TokenTypeEnum=TokenTypeEnum.access)=>{
//   return (req:UserInterface,res:Response,next:NextFunction)=>{

//     req.typeToken = typeToken;
//     next();
//   }
// }



// @Injectable()
// export class authenticationMiddleware implements NestMiddleware {

// constructor(private readonly tokenService: TokenService){}

//   async use(req: UserInterface, res: Response, next: NextFunction) {
   
// try{
// const  {authorization} = req.headers;
// const [prefix, token] = authorization?.split(" ") || [];
//   if (!prefix || !token) {
//   throw new BadRequestException("invalied token")
// }

//  const signature =await this.tokenService.GetSignature(prefix,req.typeToken)
//   if(!signature){
//    throw new BadRequestException("invalied signature")
// }
// const decoded = await this.tokenService.decodedAndFetchUser(token, signature,);
// if(!decoded){
//   throw new BadRequestException("invalied token decoded")
// }

//   req.user = decoded?.user;
//   req.decoded = decoded?.decoded;
//   return next();
// }

// catch(error){
//   throw new BadRequestException(error.message)
// }
// }


// }


