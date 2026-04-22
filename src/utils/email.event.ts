import { EventEmitter } from "events";
import { sendEmail } from "../common/service/email/sendEmail";
import { emailTemplate } from "../common/service/email/email.template";
import { otpTypeEnum } from "src/common/enums";

export const eventEmitter = new EventEmitter();


eventEmitter.on(otpTypeEnum.confirmEmail, async(data)=>{
const {email ,otp}=data;
 await sendEmail({to:email,subject:otpTypeEnum.confirmEmail,html:emailTemplate(otp as unknown as number,otpTypeEnum.confirmEmail)})
    })

//  eventEmitter.on(otpTypeEnum.forgetPassword, async(data)=>{
// const {email ,otp}=data;
//  await sendEmail({to:email,subject:otpTypeEnum.forgetPassword,html:emailTemplate(otp as unknown as number,otpTypeEnum.forgetPassword)})
//     })