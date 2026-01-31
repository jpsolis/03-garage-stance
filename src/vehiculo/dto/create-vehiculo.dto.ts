import { IsNumber, IsPositive, IsString, MinLength } from "class-validator";

export class CreateVehiculoDto {
    @IsString()
    @MinLength(4)
    patente: string;

    @IsString()
    marca: string;

    @IsString()
    modelo: string;

    @IsNumber()
    @IsPositive()
    año: number;
}
