import { registerDecorator, ValidationArguments, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface } from "class-validator";
import { createParamDecorator, ExecutionContext } from '@nestjs/common';

 @ValidatorConstraint({ name: 'matchFields', async: false })
 export class matchFields implements ValidatorConstraintInterface {
   validate(value: string, args: ValidationArguments) {
      // console.log(value , args);
     return value === args.object[args.constraints[0]];
 }
 
   defaultMessage(args: ValidationArguments) {
     return `${args.property} and ${args.constraints[0]} must be same`;
   }}
 
   
 export function isMatch(constraints :string[],validationOptions?: ValidationOptions) {
   return function (object: Object, propertyName: string) {
     registerDecorator({
       target: object.constructor,
       propertyName: propertyName,
       options: validationOptions,
       constraints,
       validator:matchFields,
     });
   };
 }


export const UserDecorator = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);
