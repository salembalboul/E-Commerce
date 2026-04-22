import { InjectModel } from "@nestjs/mongoose";
import { DBRepo } from "./db.repo";
import { Injectable } from "@nestjs/common";
import { Model } from "mongoose";
import { Coupon, HCouponDocument } from "../models/coupon.model";

@Injectable()
export class CouponRepo extends DBRepo<HCouponDocument> {
    constructor(@InjectModel(Coupon.name) protected override readonly model: Model<HCouponDocument>){
        super(model);
    }
}   