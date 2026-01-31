import { Column, Entity, PrimaryGeneratedColumn, ManyToOne } from "typeorm";
import { Reparacion } from "./";


@Entity({name: 'reparacion_detalles'})
export class ReparacionDetalle{

    @PrimaryGeneratedColumn()
    id: number;

    @Column('text')
    url: string;

    @ManyToOne(
        () => Reparacion,
        ( reparacion ) => reparacion.imagenes,
        { onDelete: 'CASCADE' }
    )
    reparacion: Reparacion
}