import { IsNumber, IsString, MinLength } from "class-validator";

export class CreateFacturaDto {

    @IsString()
    @MinLength(4)
    fecha_emision: string;

    @IsNumber()
    monto_total: number;
}