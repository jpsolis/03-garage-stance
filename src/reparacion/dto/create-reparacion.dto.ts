import { IsArray, IsNumber, IsOptional, IsPositive, IsString, MinLength } from "class-validator";

export class CreateReparacionDto {

    @IsString()
    @MinLength(4)
    fecha_ingreso: string;

    @IsString()
    @MinLength(4)
    fecha_entrega: string;

    @IsString()
    @MinLength(4)
    descripcion: string;

    @IsNumber()
    @IsPositive()
    costo_mano_obra: number;

    @IsString({each: true})
    @IsArray()
    @IsOptional()
    imagenes?: string[]; 



}
