import { InjectModel } from "@nestjs/mongoose";
import { DBRepo } from "./db.repo";
import { Injectable } from "@nestjs/common";
import { Model } from "mongoose";
import { HProductDocument, Product } from "../models";

@Injectable()
export class ProductRepo extends DBRepo<HProductDocument> {
    constructor(@InjectModel(Product.name) protected override readonly model: Model<HProductDocument>){
        super(model);
    }
}   