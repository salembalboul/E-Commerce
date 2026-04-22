import { SetMetadata } from "@nestjs/common"
import { TokenTypeEnum } from "../enums/token.enum"

export const TokenName="typeToken"

export const Token=(typeToken:TokenTypeEnum=TokenTypeEnum.access)=>{
    return SetMetadata(TokenName,typeToken)
}   