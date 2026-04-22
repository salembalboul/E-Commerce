import { InjectModel } from "@nestjs/mongoose";
import { HOTPDocument, OTP } from "../models/otp.model";
import { DBRepo } from "./db.repo";
import { Injectable } from "@nestjs/common";
import { Model } from "mongoose";

@Injectable()
export class OTPRepo extends DBRepo<HOTPDocument> {
    constructor(@InjectModel(OTP.name) protected override readonly model: Model<HOTPDocument>){
        super(model);
    }
} 