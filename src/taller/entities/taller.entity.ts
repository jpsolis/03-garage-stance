import { Reparacion } from "src/reparacion/entities";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity({name : 'taller'})
export class Taller{

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    nombre: string;

    @Column()
    direccion: string;

    @Column()
    telefono: string;




    


@OneToMany(type => Reparacion, reparacion => reparacion.reparacion)
reparaciones: Reparacion[]

}