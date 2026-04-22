import { Injectable } from '@nestjs/common';
import type {  Response } from 'express';

@Injectable()
export class AppService {
  getHello(res:Response): any {
    return res.status(200).send({message:"Hello World!"})
  }
}
