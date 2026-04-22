import { registerDecorator, ValidationArguments, ValidationOptions } from "class-validator";

   
 export function AtLeastOne(RequireFields :string[],validationOptions?: ValidationOptions) {
   return function (constructor: Function) {
     registerDecorator({
       target: constructor,
       propertyName:"",
       options: validationOptions,
       constraints:RequireFields,
       validator: {
       validate(value: string, args: ValidationArguments) {
     return RequireFields.some(field=>value===args.object[field]);
 }
 ,
   defaultMessage(args: ValidationArguments) {
     return `at least one of ${args.constraints.join(", ")} is required`;
   }
     
   }
 })
   }}


