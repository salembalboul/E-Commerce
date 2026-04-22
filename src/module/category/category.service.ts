import { BadRequestException, ConflictException, Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import { Types } from "mongoose";
import { randomUUID } from "node:crypto";
import { categoryDto, categoryQueryDto, updatecategoryDto } from "src/module/category/category.dto";
import type { HUserDocument } from "src/DB";
import { BrandRepo, CategoryRepo } from "src/DB";
import { S3Service } from "src/common/service/s3.service";


@Injectable()
export class categoryService {

constructor (
    private readonly categoryRepo:CategoryRepo,
    private readonly s3Service:S3Service,
    private readonly brandRepo:BrandRepo
){}

////createcategory
async createcategory(
    categoryDto:categoryDto,
    user:HUserDocument,
    file:Express.Multer.File){

    const {name,slogan,brands}=categoryDto
    const categoryExist=await this.categoryRepo.findOne({filter:{name}})

    if(categoryExist){
        throw new BadRequestException('category already exists')
    }

    const strictBrands= [...new Set(brands || []) ]
if(brands&& (await this.brandRepo.find( {filter:{_id: {$in:strictBrands} } } ) ).length !== strictBrands.length){
    throw new BadRequestException('brand not found')
}    

    const assetFolferId=randomUUID();
const url= await this.s3Service.uploadFile({
        file,
        path:`categories/${assetFolferId}`,
    })

    const category=await this.categoryRepo.create({
        name,
        slogan,
        image:url,
        createdBy:user._id,
        assetFolferId,
        brands:strictBrands
    })
    
    if(!category){
        await this.s3Service.deleteFile({
            path:url
        })
        throw new InternalServerErrorException('Failed to create category')
    }
    return category
}

////updatecategory
async updatecategory(
    id:Types.ObjectId,
    categoryDto:updatecategoryDto,
    user:HUserDocument){

    const {name,slogan,brands}=categoryDto
    const category=await this.categoryRepo.findOne({filter:{_id:id,createdBy:user._id}})

    if(!category){
        throw new NotFoundException('category not found')}

  if(name && await this.categoryRepo.findOne({filter:{name,createdBy:user._id}})){
        throw new ConflictException('category name already exists')}

const strictBrands= [...new Set(brands || []) ]

if(brands&& (await this.brandRepo.find( {filter:{_id: {$in:strictBrands} } } ) ).length !== strictBrands.length){
    throw new BadRequestException('brand not found')
}   

   const updatedcategory= await this.categoryRepo.findOneAndUpdate({
    filter:{_id:id,createdBy:user._id}},
    {update:{name,slogan,brands:strictBrands}})
  
    return updatedcategory
}

////updatecategoryImage
async updatecategoryImage(
    id:Types.ObjectId,
    user:HUserDocument,
    file:Express.Multer.File){

    const category=await this.categoryRepo.findOne({filter:{_id:id,createdBy:user._id}})

    if(!category){
        throw new NotFoundException('category not found')}

    const url= await this.s3Service.uploadFile({
            file,
            path:`categories/${category.assetFolferId}`,
        })

    category.image=url

    const updatedcategory= await this.categoryRepo.findOneAndUpdate({filter:{_id:id}},{update:{image:url}})
    if(!updatedcategory){
        await this.s3Service.deleteFile({
            path:url
        })
        throw new InternalServerErrorException('Failed to update category image')
    }
        await this.s3Service.deleteFile({
            path:category.image
        })
    return updatedcategory
}

////freezecategory
async freezecategory(
    id:Types.ObjectId,
    user:HUserDocument)
    {
    const category=await this.categoryRepo.findOneAndUpdate(
        {filter:{_id:id,deletedAt:{$exists:false}}},
        {update:{deletedAt:new Date(),updatedBy:user._id}})

    if(!category){
        throw new NotFoundException('category not found or already deleted')}

    return category
}

//////restorecategory
async restorecategory(
    id:Types.ObjectId,
    user:HUserDocument){
    const category=await this.categoryRepo.findOneAndUpdate(
        {filter:{_id:id,deletedAt:{$exists:true},paranoid:false}},
        {update:{$unset:{deletedAt:""},restoredAt:new Date(),updatedBy:user._id}})

    if(!category){
        throw new NotFoundException('category not found or already restored')}

    return category
}

//////deletecategory
async deletecategory(
    id:Types.ObjectId,    
){
    const category =await this.categoryRepo.findOneAndDelete({filter:{_id:id,deletedAt:{$exists:true},paranoid:false}})
    if(!category){
        throw new NotFoundException('category not found or already deleted')}

        await this.s3Service.deleteFile({
            path:category.image
        })

    return category
}

//////getAllcategories
async getAllcategories(
    query:categoryQueryDto
){
const {page=1,limit=10,search}=query
    const {currentPage, countDoc, totalPages ,result}=await this.categoryRepo.paginate({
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