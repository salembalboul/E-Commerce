import { InjectModel } from "@nestjs/mongoose";
import { DBRepo } from "./db.repo";
import { Injectable } from "@nestjs/common";
import { Model } from "mongoose";
import { HOrderDocument, Order } from "../models";

@Injectable()
export class OrderRepo extends DBRepo<HOrderDocument> {
    constructor(@InjectModel(Order.name) protected override readonly model: Model<HOrderDocument>){
        super(model);
    }
}   