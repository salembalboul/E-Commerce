import { applyDecorators } from '@nestjs/common';
import { Token } from './token.decorator';
import { Role } from './role.decorator';
import { roleType, TokenTypeEnum } from '../enums';
import { UseGuards } from '@nestjs/common';
import { AuthenticationGuard } from '../guards/authentication.guard';
import { AuthorizationGuard } from '../guards/authorization.guard';

export function Auth({ typeToken=TokenTypeEnum.access,role=[roleType.user] }: { typeToken?:TokenTypeEnum,role?:roleType[]} = {} ) {
  return applyDecorators(

 //@SetMetadata("typeToken",TokenTypeEnum.access)
 //@SetMetadata("access_roles",[roleType.user])
 
 Token(typeToken),
 Role(role),
 UseGuards(AuthenticationGuard,AuthorizationGuard),
  );
}           