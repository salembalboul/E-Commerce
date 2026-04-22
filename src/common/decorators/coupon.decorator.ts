import {ValidationArguments, ValidatorConstraint, ValidatorConstraintInterface } from "class-validator";

 @ValidatorConstraint({ name: 'couponValidator', async: false })
 export class couponValidator implements ValidatorConstraintInterface {
   validate(value: any, args: ValidationArguments) {
     const obj = args.object as any
     const fromDate=obj.fromDate
     const toDate=obj.toDate
     const now= new Date()

     return fromDate<=now && toDate>=fromDate

 }
 
   defaultMessage(args: ValidationArguments) {
return `fromDate should be greater than or equal to now and less than or equal to toDate`
  }}
 
   
 