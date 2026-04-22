import { SetMetadata } from "@nestjs/common"
import { roleType } from "../enums/user.enum"

export const RoleName="access_roles"

export const Role=(access_roles:roleType[]) =>{
    return SetMetadata(RoleName,access_roles)

}   