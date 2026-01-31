import { IsEmail, IsString, MinLength } from "class-validator";

export class CreateClienteDto {
    @IsString()
    @MinLength(5)
    nombre: string;

    @IsString()
    @MinLength(9)
    telefono: string;

    @IsEmail()
    @MinLength(5)
    email: string;

}