import { InjectModel } from "@nestjs/mongoose";
import { DBRepo } from "./db.repo";
import { Injectable } from "@nestjs/common";
import { Model } from "mongoose";
import { HCartDocument, Cart } from "../models";

@Injectable()
export class CartRepo extends DBRepo<HCartDocument> {
    constructor(@InjectModel(Cart.name) protected override readonly model: Model<HCartDocument>){
        super(model);
    }
}   