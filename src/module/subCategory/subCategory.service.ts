import { BadRequestException, ConflictException, Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common"
import { S3Service } from "src/common/service/s3.service"
import { BrandRepo, CategoryRepo, SubCategoryRepo } from "src/DB"
import type {HUserDocument} from 'src/DB'
import { subCategoryDto, subCategoryQueryDto, updatesubCategoryDto } from "./subCategory.dto"
import { randomUUID } from "crypto"
import { Types } from "mongoose"


@Injectable()
export class subCategoryService {

constructor (
    private readonly subCategoryRepo:SubCategoryRepo,
    private readonly s3Service:S3Service,
    private readonly brandRepo:BrandRepo,
    private readonly categoryRepo:CategoryRepo
){}

////createsubCategory  
async createsubCategory(
    subCategoryDto:subCategoryDto,
    user:HUserDocument,
    file:Express.Multer.File){

    const {name,slogan,brands,category}=subCategoryDto
    const CategoryExists=await this.categoryRepo.findOne({filter:{_id:category}})

    if(!CategoryExists){
        throw new BadRequestException('subCategory not found')
    }
    

    const strictBrands= [...new Set(brands || []) ]
if(brands&& (await this.brandRepo.find( {filter:{_id: {$in:strictBrands} } } ) ).length !== strictBrands.length){
    throw new BadRequestException('brand not found')
}    

    const assetFolferId=randomUUID();
const url= await this.s3Service.uploadFile({
        file,
        path:`Categories/${assetFolferId}`,
    })

    const subCategory=await this.subCategoryRepo.create({
        name,
        slogan,
        image:url,
        createdBy:user._id,
        assetFolferId,
        brands:strictBrands,
        category
    })
    
    if(!subCategory){
        await this.s3Service.deleteFile({
            path:url
        })
        throw new InternalServerErrorException('Failed to create subCategory')
    }
    return subCategory
}

////updatesubCategory
async updatesubCategory(
    id:Types.ObjectId,
    subCategoryDto:updatesubCategoryDto,
    user:HUserDocument){

    const {name,slogan,brands}=subCategoryDto
    const subCategory=await this.subCategoryRepo.findOne({filter:{_id:id,createdBy:user._id}})

    if(!subCategory){
        throw new NotFoundException('subCategory not found')}

  if(name && await this.subCategoryRepo.findOne({filter:{name,createdBy:user._id}})){
        throw new ConflictException('subCategory name already exists')}

const strictBrands= [...new Set(brands || []) ]

if(brands&& (await this.brandRepo.find( {filter:{_id: {$in:strictBrands} } } ) ).length !== strictBrands.length){
    throw new BadRequestException('brand not found')
}   

   const updatedsubCategory= await this.subCategoryRepo.findOneAndUpdate({
    filter:{_id:id,createdBy:user._id}},
    {update:{name,slogan,brands:strictBrands}})
  
    return updatedsubCategory
}

////updatesubCategoryImage
async updatesubCategoryImage(
    id:Types.ObjectId,
    user:HUserDocument,
    file:Express.Multer.File){

    const subCategory=await this.subCategoryRepo.findOne({filter:{_id:id,createdBy:user._id}})

    if(!subCategory){
        throw new NotFoundException('subCategory not found')}

    const url= await this.s3Service.uploadFile({
            file,
            path:`categories/${subCategory.assetFolferId}`,
        })

    const oldImage= subCategory.image

    const updatedsubCategory= await this.subCategoryRepo.findOneAndUpdate({filter:{_id:id}},{update:{image:url}})
    if(!updatedsubCategory){
        await this.s3Service.deleteFile({
            path:oldImage
        })
        throw new InternalServerErrorException('Failed to update subCategory image')
    }
        await this.s3Service.deleteFile({
            path:subCategory.image
        })
    return updatedsubCategory
}

////freezesubCategory
async freezesubCategory(
    id:Types.ObjectId,
    user:HUserDocument)
    {
    const subCategory=await this.subCategoryRepo.findOneAndUpdate(
        {filter:{_id:id,deletedAt:{$exists:false}}},
        {update:{deletedAt:new Date(),updatedBy:user._id}})

    if(!subCategory){
        throw new NotFoundException('subCategory not found or already deleted')}

    return subCategory
}

//////restoresubCategory
async restoresubCategory(
    id:Types.ObjectId,
    user:HUserDocument){
    const subCategory=await this.subCategoryRepo.findOneAndUpdate(
        {filter:{_id:id,deletedAt:{$exists:true},paranoid:false}},
        {update:{$unset:{deletedAt:""},restoredAt:new Date(),updatedBy:user._id}})

    if(!subCategory){
        throw new NotFoundException('subCategory not found or already restored')}

    return subCategory
}

//////deletesubCategory
async deletesubCategory(
    id:Types.ObjectId,    
){
    const subCategory =await this.subCategoryRepo.findOneAndDelete({filter:{_id:id,deletedAt:{$exists:true},paranoid:false}})
    if(!subCategory){
        throw new NotFoundException('subCategory not found or already deleted')}

        await this.s3Service.deleteFile({
            path:subCategory.image
        })

    return subCategory
}

//////getAllsubCategories
async getAllsubCategories(
    query:subCategoryQueryDto
){
const {page=1,limit=10,search}=query
    const {currentPage, countDoc, totalPages ,result}=await this.subCategoryRepo.paginate({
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
   await this.subCategoryRepo.getModel().populate(result, [
    { path: 'brands', select: 'name' },
    { path: 'category', select: 'name' },
    { path: 'createdBy', select: 'name email' }
  ])
    
  return {currentPage, countDoc, totalPages ,result}
}

}