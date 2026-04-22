import { MongooseModule, Prop, Schema, SchemaFactory, Virtual } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { genderType, providerType, roleType } from 'src/common/enums';
import type { HOTPDocument } from './otp.model';
import { GenerateHash } from 'src/utils';


@Schema({ timestamps: true , toJSON: { virtuals: true }, toObject: { virtuals: true },strictQuery:true} )
export class User {

  @Prop({type:String,required:true,minlength:3})
  fName: string;
  
  @Prop({type:String,required:true,minlength:3})
  lName: string;

  @Virtual({
 get: function () {
        return this.fName + ' ' + this.lName },
set: function (v: string) {
    const fName=v.split(' ')[0];
    const lName=v.split(' ')[1];
}})
  userName: string;

@Prop({type:String,required:true,unique:true})
email: string;
 
 @Prop({type:String,required:true,trim:true})
password:string
 
@Prop({type:Number,required:true})
age: number;

@Prop({type:Boolean})
confirmed:boolean

@Prop({type:String,enum:genderType,required:true})
gender: genderType;

@Prop({type:String})
address: string;

@Prop({type:String,enum:roleType ,default:roleType.user})
role: roleType;

@Prop({type:String,enum:providerType ,default:providerType.local})
provider: providerType;

@Prop({type:String})
phone: string;

@Prop( {type:Date, default: Date.now } )
changeCredentialAt: Date;

@Virtual()
otp:HOTPDocument
@Prop({type:[{type:Types.ObjectId,ref:"Product"}]})
whishList:Types.ObjectId[]
}

export const UserSchema = SchemaFactory.createForClass(User);
export type HUserDocument = HydratedDocument<User>;

UserSchema.virtual('otp', {
  ref: 'OTP',
  localField: '_id',
  foreignField: 'createdBy',
})


export const UserModel=MongooseModule.forFeatureAsync([{ name: User.name,useFactory:()=>{
UserSchema.pre('save',async function (next) {
  if (this.isModified('password')) {
    this.password = await GenerateHash(this.password.toString());
  }
next();
})
return UserSchema

}
}])

