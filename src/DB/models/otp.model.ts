import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
import mongoose from "mongoose";
import { eventEmitter, otpTypeEnum } from "src/common";
import { GenerateHash } from "src/utils";


@Schema({ timestamps: true})
export class OTP {

    @Prop({type:String,required:true})
    code:string

   @Prop({type:mongoose.Types.ObjectId,ref:'User',required:true})
    createdBy:mongoose.Types.ObjectId

    @Prop({required:true,type:String,enum:otpTypeEnum})    
    type:otpTypeEnum

    @Prop({type:Date,required:true})
    expireAt:Date

}

export const OTPSchema = SchemaFactory.createForClass(OTP);
export type HOTPDocument = HydratedDocument<OTP>;

OTPSchema.pre('save',async function (this:HOTPDocument&{is_new?:boolean,plainCode?:string},next){
    console.log(this);

    if(this.isModified('code')){
       this.plainCode=this.code;
       this.is_new=this.isNew;
   this.code=await GenerateHash(this.code)
   await this.populate([{path:'createdBy',select:'email'}])
    }
})

OTPSchema.post('save', async function (doc,next) {
    const that =this as HOTPDocument&{is_new?:boolean,plainCode?:string}

if(that.is_new) {
    eventEmitter.emit(doc.type,{email:(doc.createdBy as any).email,otp:that.plainCode});
}
next()

})

OTPSchema.index({ "expireAt": 1 }, { expireAfterSeconds: 0 });

export const OTPModel=MongooseModule.forFeature([{ name: OTP.name, schema: OTPSchema}])