import { BadRequestException, Injectable } from "@nestjs/common";
import { DeleteObjectCommand, DeleteObjectsCommand, GetObjectCommand, ListObjectsV2Command, ObjectCannedACL, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { StoreType } from "../enums";
import { createReadStream } from "fs";
import { randomUUID } from "crypto";
import { Upload } from "@aws-sdk/lib-storage";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

@Injectable()
export class S3Service{
    private readonly s3Client: S3Client
 constructor(){
    this.s3Client = new S3Client({
        region: process.env.AWS_REGION!,
        credentials: {
            accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
            secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
        },
    })
 }   
 
 uploadFile=async(
        {   
        storeType=StoreType.memory,
        Bucket=process.env.AWS_BUCKET_NAME!,
        file,
        path,
        ACL="private",
        }:{
            Bucket?:string,
            path?:string,
            file:Express.Multer.File,
            ACL?:ObjectCannedACL,
            storeType?:StoreType 
        }
    ):Promise<string>=>{
            const command= new PutObjectCommand({
                Bucket,
                Key:`${process.env.APPLICATION_NAME!}/${path}/${randomUUID()}_${file.originalname}`,
                Body:storeType === StoreType.memory ? file.buffer : createReadStream(file.buffer),
                ACL,
            })
             await this.s3Client.send(command)

    if (!command.input.Key) throw new BadRequestException("Failed to upload file")

    return command.input.Key
  }

uploadLargeFile = async ({
    path,
    file,
    storeType = StoreType.disk,
    Bucket = process.env.AWS_BUCKET_NAME,
    ACL = "private"
  }: {
    path: string
    file: Express.Multer.File
    storeType?: StoreType
    Bucket?: string
    ACL?: ObjectCannedACL
  }): Promise<string> =>{
    const upload=new Upload({
        client:this.s3Client,
        params:{
            Bucket,
            Key:`${process.env.APPLICATION_NAME!}/${path}/${randomUUID()}_${file.originalname}`,
            Body:storeType === StoreType.memory ? file.buffer : createReadStream((file as any).path),
            ACL,
        }
    })
    upload.on("httpUploadProgress",(progress)=>{
        console.log(progress);
    });
    const {key}:any =await upload.done()
   if (!key) throw new BadRequestException("Failed to upload file");
    return key
  }

uploadFiles =async({
    files,
    path,
    storeType=StoreType.memory,
    Bucket=process.env.AWS_BUCKET_NAME!,
    ACL="private",
    useLargeFile=false,
  }:{
    files:Express.Multer.File[],
    path:string,
    storeType?:StoreType,
    Bucket?:string,
    ACL?:ObjectCannedACL,
    useLargeFile?:boolean,
  }):Promise<string[]>=>{

    let urls:string[]=[]
    if(useLargeFile ==false){
urls=await Promise.all(files.map(file=>{return this.uploadFile({file,path,storeType,Bucket,ACL})}))
 
    }else{urls=await Promise.all(files.map(file=>{return this.uploadLargeFile({file,path,storeType,Bucket,ACL})}))}
   
    return urls
  }

createUploadPresignedUrl= async(
    {Bucket=process.env.AWS_BUCKET_NAME!,
        path,
        originalname,
        contentType,
        expiresIn=60,
    }:
        {
        Bucket?:string,
        path:string,
        originalname:string,
        contentType:string,
        expiresIn?:number,
    }  
  )=>{
    const command=new PutObjectCommand({
        Bucket,
        Key:`${process.env.APPLICATION_NAME!}/${path}/${randomUUID()}_${originalname}`,
        ContentType:contentType,
    })
    const url=await getSignedUrl(this.s3Client,command,{expiresIn})
    
    if(!command.input.Key) throw new BadRequestException("Failed to create upload presigned url")
    
    return {url,key:command.input.Key}
    
  }

getFile =async(
    {Bucket=process.env.AWS_BUCKET_NAME!,
        path,
    }:
        {
        Bucket?:string,
        path:string,
    }  
  )=>{
    const command=new GetObjectCommand({
        Bucket,
        Key:path
    })
    
    return this.s3Client.send(command)
      }

createGetFilePresignedUrl=async(
    {
        Bucket=process.env.AWS_BUCKET_NAME!,
        path,
        downloadName,
    }:
        {
        Bucket?:string,
        path:string,
        downloadName?:string | undefined,
    }  
    )=>{
    const command=new GetObjectCommand({
        Bucket,
        Key:path,
        ResponseContentDisposition:downloadName ? `attachment; filename="${downloadName}"` : undefined
    })
return getSignedUrl(this.s3Client,command, {expiresIn:60})
    }

deleteFile = async (
    {
        path,
        Bucket=process.env.AWS_BUCKET_NAME!,
    }:
    {
        path:string,
        Bucket?:string,
    }
)=>{
    const command=new DeleteObjectCommand({
        Bucket,
        Key:path
    })
    return this.s3Client.send(command)
}

deleteFiles = async (
        {
            urls,
            Bucket=process.env.AWS_BUCKET_NAME!,
            Quiet=false
        }:
        {
            urls:string[],
            Bucket?:string,
            Quiet?:boolean
        }
    ) => {
    const command = new DeleteObjectsCommand({
      Bucket,
      Delete: {
        Objects: urls.map(url => ({ Key: url })),
        Quiet
      }
    })
    return this.s3Client.send(command)
  }

  listFiles = async ({
    Bucket = process.env.AWS_BUCKET_NAME,
    path
  }: {
    Bucket?: string
    path: string
  }) => {
    const command = new ListObjectsV2Command({
      Bucket,
      Prefix: `${process.env.APPLICATION_NAME}/${path}`
    })

    return this.s3Client.send(command)
  }
}

       
    