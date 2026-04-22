import { Controller, Get,Req, Res  } from '@nestjs/common';
import { AppService } from './app.service';
import type { NextFunction, Request ,Response } from 'express';
import { S3Service } from './common/service/s3.service';

@Controller("redirect")
export class AppController {
  constructor(private readonly appService: AppService,private readonly s3Service:S3Service) {}

  @Get()
  getHello(@Req() req:Request,@Res() res:Response): any {
   
    return this.appService.getHello(res);
  }
  
@Get("/upload/*path")
async GetFile(@Req() req:Request,@Res() res:Response,next:NextFunction){
    const {path}=req.params as unknown as {path:string[] };
    const key =path.join("/");
    const result=await this.s3Service.getFile({path:key});
    const stream=result.Body as NodeJS.ReadableStream;
    res.set("cross-origin-embedder-policy","cross-origin")
    res.setHeader("content-type",result?.ContentType || "application/octet-stream")
    stream.pipe(res);

}
}
