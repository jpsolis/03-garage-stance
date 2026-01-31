import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";


@Entity({name: 'vehiculos'})
export class Vehiculo {

@PrimaryGeneratedColumn()
id: number;

@Column()
patente: string;

@Column()
marca: string;

@Column()
modelo: string;

@Column()
año: number;

}
