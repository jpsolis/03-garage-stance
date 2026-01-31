import { IsString, MinLength } from "class-validator";

export class CreateTallerDto{

    @IsString()
    @MinLength(4)
    nombre: string;

    @IsString()
    @MinLength(4)
    direccion: string;

    @IsString()
    @MinLength(4)
    telefono: string;

}