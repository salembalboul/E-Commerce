import {  IsEmail, IsNotEmpty, IsNumber, IsString, IsStrongPassword, Matches, Max, MaxLength, Min, MinLength, ValidateIf } from 'class-validator';
import { isMatch } from 'src/common';


export class resendOtpDto {

    @IsEmail()
    @IsNotEmpty()
    email: string;

}
export class LogInDto extends resendOtpDto{

    @IsStrongPassword()
    @IsNotEmpty()
    password: string;

}

export class confirmEmailDto extends resendOtpDto {
    
    @IsString()
    @IsNotEmpty()
    @Matches(/^[0-9]{6}$/)
    code:string
}


export class SignUpDto extends LogInDto {
    
    @IsString( )
    @IsNotEmpty()
    @MaxLength(20)
    @MinLength(3)
    @ValidateIf((data:SignUpDto)=>{
        return Boolean(!data.userName)
    })
    fName:string;

    @IsString( )
    @IsNotEmpty()
    @MaxLength(20)
    @MinLength(3)
    @ValidateIf((data:SignUpDto)=>{
        return Boolean(!data.userName)
    })
    lName:string;
 
    @IsString( )
    @IsNotEmpty()
    @MaxLength(20)
    @MinLength(3)
    @ValidateIf((data:SignUpDto)=>{
        return Boolean(!data.fName&& data.lName)
    })
    userName:string;
 
    @IsNumber()
    @IsNotEmpty()
    @Min(18)
    @Max(60)
    age: number;

    @IsString()
    role:string;

    @IsString()
    gender:string;

    @isMatch(['password'])
    @ValidateIf((data:SignUpDto)=>{
        return Boolean(data.password);
    })
    cPassword: string;

    @IsNotEmpty()
    address: string;

}