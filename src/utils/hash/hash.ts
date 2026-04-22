import {hash ,compare} from "bcrypt" 

export const GenerateHash = async (plainText:string,saltRounds:number = Number(process.env.SALT_ROUNDS))=>{
   return hash(plainText,saltRounds)
}

export const GenerateCompare = async (plainText:string,cipherText:string)=>{
    return compare(plainText,cipherText)
}