// import { v2 as cloudinary } from 'cloudinary'
// import { Injectable, InternalServerErrorException } from '@nestjs/common'


// cloudinary.config({
//     cloud_name: process.env.cloud_name,
//     api_key: process.env.api_key,
//     api_secret: process.env.api_secret,
// })
// export default cloudinary

// @Injectable()
// export class CloudinaryService {

// constructor(){
//     cloudinary.config({
//         cloud_name: process.env.cloud_name,
//         api_key: process.env.api_key,
//         api_secret: process.env.api_secret,
//     })
// }

//   async uploadFile({ file, path }): Promise<string> {
//     try {
//       const result = await cloudinary.uploader.upload(file.path, {
//         folder: path,
//       })
//       return result.secure_url
//     } catch (e) {
//         console.log(e)
//       throw new InternalServerErrorException('upload failed')
//     }
//   }


//   async deleteFile({ path }: { path: string }) {
//     try {
//       const publicId = this.extractPublicId(path)
//       await cloudinary.uploader.destroy(publicId)
//     } catch (e) {
//         console.log(e)
//       throw new InternalServerErrorException('delete failed')
//     }
//   }

//   private extractPublicId(url: string): string {
//     const parts = url.split('/')
//     const fileName = parts[parts.length - 1]
//     return `${parts[parts.length - 2]}/${fileName.split('.')[0]}`
//   }
// }
