import { Request } from "express";
import { HUserDocument } from "src/DB";
import { JwtPayload } from "jsonwebtoken";
import { TokenTypeEnum } from "../enums";

export interface UserInterface extends Request{
    user:HUserDocument,
    decoded:JwtPayload,
    typeToken?:TokenTypeEnum
}
    
