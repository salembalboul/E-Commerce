import { InjectModel } from "@nestjs/mongoose";
import { DBRepo } from "./db.repo";
import { Injectable } from "@nestjs/common";
import { Model } from "mongoose";
import { Category, HCategoryDocument } from "../models/category.model";

@Injectable()
export class CategoryRepo extends DBRepo<HCategoryDocument> {
    constructor(@InjectModel(Category.name) protected override readonly model: Model<HCategoryDocument>){
        super(model);
    }
}   