import { Reparacion } from "src/reparacion/entities";
import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({name: 'facturas'})
export class Factura{

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    fecha_emision: string;

    @Column()
    monto_total: number;

    @OneToOne(() => Reparacion, (reparacion) => reparacion.id, {
        cascade: true,
    })

    @JoinColumn()
    reparacion: Reparacion

}