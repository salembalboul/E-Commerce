import { InjectModel } from "@nestjs/mongoose";
import { DBRepo } from "./db.repo";
import { Injectable } from "@nestjs/common";
import { Model } from "mongoose";
import {HUserDocument } from "../models/user.model";

@Injectable()
export class UserRepo extends DBRepo<HUserDocument> {
    constructor(@InjectModel("User") protected override readonly model:Model<HUserDocument>){
        super(model)
    }
}   