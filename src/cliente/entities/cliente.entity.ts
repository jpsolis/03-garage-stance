import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';


@Entity({name : 'clientes'})
export class Cliente {

@PrimaryGeneratedColumn()
id: number;

@Column()
nombre: string;

@Column()
telefono: string;

@Column()
email: string;
}