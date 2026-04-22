import {ValidationArguments, ValidatorConstraint, ValidatorConstraintInterface } from "class-validator";
import { Types } from "mongoose";

 @ValidatorConstraint({ name: 'idMongo', async: false })
 export class idMongo implements ValidatorConstraintInterface {
   validate(ids: string[], args: ValidationArguments) {
     return ids.filter(id=> Types.ObjectId.isValid(id)).length===ids.length
 }
 
   defaultMessage(args: ValidationArguments) {
     return `id is not valid`;
   }}
 
    