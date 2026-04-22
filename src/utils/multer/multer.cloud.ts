import multer from 'multer';
import type { Request } from 'express';
import { StoreType } from 'src/common';
import { fileValidation } from './multer.fileValidation';
import { BadRequestException } from '@nestjs/common';
import os from 'os';

export const multerCloud=(
       {fileType=fileValidation.image, 
        storeType=StoreType.memory}:
       
       {fileType?:string[], 
       storeType?:StoreType}
      )=>{
    return {
     
      storage : storeType === StoreType.memory ? multer.memoryStorage() : 
      multer.diskStorage({
      
     destination: os.tmpdir(),
     
     filename: (req: Request, file: Express.Multer.File, cb) => {
     cb(null, `${Date.now()}-${file.originalname}`)
      }
    }),

      fileFilter : (req: Request, file: Express.Multer.File, cb: Function) => {
     if (!fileType.includes(file.mimetype)) {
     cb(new BadRequestException('Invalid file type'))
     } else {
     cb(null, true)
     }
     }
 }   
}


