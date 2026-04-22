import nodemailer from "nodemailer";
import Mail from "nodemailer/lib/mailer/index.js";


export const sendEmail= async (mailOptions:Mail.Options)=>{


const transporter = nodemailer.createTransport({
  service: "gmail",
  port: 465,
  secure: true, 
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

  const info = await transporter.sendMail({
    from: `ECommerceApp<${process.env.EMAIL_USER}>`,
    ...mailOptions
  });

  console.log("Message sent: %s", info.messageId);

}

export const generateOTP= async()=>{
  return Math.floor(Math.random() *(999999-100000)+100000)
}