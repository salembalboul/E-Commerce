import { BadRequestException, ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import {BrandRepo} from 'src/DB/repositories/brand.repo'
import {BrandDto, queryDto, updateBrandDto} from 'src/module/brand/brand.dto'
import type {HUserDocument} from 'src/DB'
import { S3Service } from 'src/common/service/s3.service';
import { Types } from 'mongoose';

@Injectable()
export class BrandService {

constructor (
    private readonly brandRepo:BrandRepo,
    private readonly s3Service:S3Service
){}

////createBrand
async createBrand(
    brandDto:BrandDto,
    user:HUserDocument,
    file:Express.Multer.File){

    const {name,slogan}=brandDto
    const brandExist=await this.brandRepo.findOne({filter:{name}})

    if(brandExist){
        throw new BadRequestException('Brand already exists')
    }

const url= await this.s3Service.uploadFile({
        file,
        path:`brands`,
    })

    const brand=await this.brandRepo.create({
        name,
        slogan,
        image:url,
        createdBy:user._id
    })
    
    if(!brand){
        await this.s3Service.deleteFile({
            path:url
        })
        throw new InternalServerErrorException('Failed to create brand')
    }
    return brand
}

////updateBrand
async updateBrand(
    id:Types.ObjectId,
    brandDto:updateBrandDto,
    user:HUserDocument){

    const {name,slogan}=brandDto
    const brand=await this.brandRepo.findOne({filter:{_id:id,createdBy:user._id}})

    if(!brand){
        throw new NotFoundException('Brand not found')}

  if(name && await this.brandRepo.findOne({filter:{name}})){
        throw new ConflictException('Brand already exists')
    }
    brand.name=name as unknown as string
      
   const updatedBrand= await this.brandRepo.findOneAndUpdate({filter:{_id:id,createdBy:user._id}},{update:{name,slogan}})
   return updatedBrand
}

////updateBrandImage
async updateBrandImage(
    id:Types.ObjectId,
    user:HUserDocument,
    file:Express.Multer.File){

    const brand=await this.brandRepo.findOne({filter:{_id:id,createdBy:user._id}})

    if(!brand){
        throw new NotFoundException('Brand not found')}

    const url= await this.s3Service.uploadFile({
            file,
            path:`brands`,
        })

    brand.image=url

    const updatedBrand= await this.brandRepo.findOneAndUpdate({filter:{_id:id}},{update:{image:url}})
    if(!updatedBrand){
        await this.s3Service.deleteFile({
            path:url
        })
        throw new InternalServerErrorException('Failed to update brand image')
    }
        await this.s3Service.deleteFile({
            path:brand.image
        })
    return updatedBrand
}

////freezeBrand
async freezeBrand(
    id:Types.ObjectId,
    user:HUserDocument)
    {
    const brand=await this.brandRepo.findOneAndUpdate(
        {filter:{_id:id,deletedAt:{$exists:false}}},
        {update:{deletedAt:new Date(),updatedBy:user._id}})

    if(!brand){
        throw new NotFoundException('Brand not found or already deleted')}

    return brand
}

//////restoreBrand
async restoreBrand(
    id:Types.ObjectId,
    user:HUserDocument){
    const brand=await this.brandRepo.findOneAndUpdate(
        {filter:{_id:id,deletedAt:{$exists:true},paranoid:false}},
        {update:{$unset:{deletedAt:""},restoredAt:new Date(),updatedBy:user._id}})

    if(!brand){
        throw new NotFoundException('Brand not found or already restored')}

    return brand
}

//////deleteBrand
async deleteBrand(
    id:Types.ObjectId,    
){
    const brand =await this.brandRepo.findOneAndDelete({filter:{_id:id,deletedAt:{$exists:true},paranoid:false}})
    if(!brand){
        throw new NotFoundException('Brand not found or already deleted')}

        await this.s3Service.deleteFile({
            path:brand.image
        })

    return brand
}

//////getAllBrands
async getAllBrands(
    query:queryDto
){
const {page=1,limit=2,search}=query
    const {currentPage, countDoc, totalPages ,result}=await this.brandRepo.paginate({
        filter:{
            ...(search?{
                $or:[
                    {name:{ $regex:search, options:"i"} },
                    {slogan:{ $regex:search, options:"i"}}
                ] 
                }:{})      
        },
        query:{page,limit}
    })
  return {currentPage, countDoc, totalPages ,result}
}

}