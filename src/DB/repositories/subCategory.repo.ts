import { InjectModel } from "@nestjs/mongoose";
import { DBRepo } from "./db.repo";
import { Injectable } from "@nestjs/common";
import { Model } from "mongoose";
import { SubCategory, HSubCategoryDocument } from "../models";

@Injectable()
export class SubCategoryRepo extends DBRepo<HSubCategoryDocument> {
    constructor(@InjectModel(SubCategory.name) protected readonly model: Model<HSubCategoryDocument>){
        super(model);
    }
    public getModel() {
    return this.model
  }
}       