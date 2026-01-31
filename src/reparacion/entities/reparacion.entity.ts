import { Column, Entity, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { ReparacionDetalle } from "./";
import { User } from "../../auth/entities/user.entity";
import { Factura } from "src/factura/entities/factura.entity";
import { Taller } from "src/taller/entities/taller.entity";

@Entity({name: 'reparaciones'})
export class Reparacion {

@PrimaryGeneratedColumn()
id: number;

@Column()
fecha_ingreso: string;

@Column()
fecha_entrega: string;

@Column()
descripcion: string;

@Column()
costo_mano_obra: number;

@ManyToOne(
    () => User,
    ( user ) => user.reparacion,
    { eager: true}
)
    user: User


@OneToMany(
    () => ReparacionDetalle,
    (reparacionDetalle) => reparacionDetalle.reparacion,
    { cascade: true, eager: true }
)
imagenes?: ReparacionDetalle[];


@OneToOne(() => Factura, (factura) => factura.reparacion)
factura: Factura;

@ManyToOne(() => Taller,  ( taller ) => taller.reparaciones)
reparacion: Reparacion;

}
