import { Injectable } from '@nestjs/common';
import { ReparacionService } from '../reparacion/reparacion.service';
import { initialData } from './data/seed-data';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../auth/entities/user.entity';
import { Repository } from 'typeorm';
import { VehiculoService } from '../vehiculo/vehiculo.service';
import { Reparacion } from '../reparacion/entities';
import { ClienteService } from 'src/cliente/cliente.service';
import { FacturaService } from 'src/factura/factura.service';
import { TallerService } from '../taller/taller.service';

@Injectable()
export class SeedService {
  constructor(
    private readonly reparacionService: ReparacionService,
    private readonly vehiculoService: VehiculoService,
    private readonly clienteService: ClienteService,
    private readonly facturaService: FacturaService,
    private readonly tallerService: TallerService,

    @InjectRepository( User )
    private readonly userRepository: Repository<User>,

    // @InjectRepository( Reparacion )
    // private readonly reparacionRepository: Repository<Reparacion>,

    // @InjectRepository( Vehiculo )
    // private readonly vehiculoRepository: Repository<Vehiculo>
  ) {}

  async runSeed() {
    await this.deleteTables();

    const adminUser = await this.insertUsers();
    await this.insertVehiculos( adminUser );
    await this.insertReparaciones( adminUser );
    await this.insertClientes(adminUser);
    await this.insertFacturas(adminUser);
    await this.insertTaller(adminUser);

    return 'SEED EXECUTED';
  }

  private async deleteTables() {
    await this.reparacionService.deleteAllReparaciones();
    await this.vehiculoService.deleteAllVehiculos();
    await this.clienteService.deleteAllClientes();
    await this.facturaService.deleteAllFacturas();
    await this.tallerService.deleteAllTaller();

    const queryBuilder = this.userRepository.createQueryBuilder();
    await queryBuilder
      .delete()
      .where({})
      .execute()

   // await this.vehiculoService.deleteAllVehiculos();

    // const queryBuilderUser = this.userRepository.createQueryBuilder();
    // await queryBuilderUser.delete().where({}).execute();

    // const queryBuilderVehiculo = this.vehiculoRepository.createQueryBuilder();
    // await queryBuilderVehiculo
    //   .delete()
    //   .where({})
    //   .execute()
  }

  private async insertUsers() {
    const seedUsers = initialData.users;

    const users: User[] = [];

    seedUsers.forEach((user) => {
      users.push(this.userRepository.create( user ));
    });

    const dbUsers = await this.userRepository.save( seedUsers );

    return dbUsers[0];
  }

  private async insertReparaciones( user : User ) {
    await this.reparacionService.deleteAllReparaciones();

    const reparaciones = initialData.reparaciones;

    const insertPromises: any[] = [];

    reparaciones.forEach( reparacion => {
      insertPromises.push( this.reparacionService.create( reparacion, user ) );
    });

    await Promise.all( insertPromises );

    return true;
  }

  private async insertVehiculos( user : User ){

    await this.vehiculoService.deleteAllVehiculos();
    const seedVehiculos = initialData.vehiculos;

    const vehiculos: any[] = [];

    seedVehiculos.forEach( vehiculo => {
      vehiculos.push( this.vehiculoService.create(vehiculo))
    });

    await Promise.all( vehiculos );

  }

  private async insertClientes( user : User ){

    await this.clienteService.deleteAllClientes();
    const seedClientes = initialData.clientes;

    const clientes: any[] = [];
    seedClientes.forEach( cliente => {
      clientes.push( this.clienteService.create(cliente))
    });

    await Promise.all( clientes );

  }

   private async insertFacturas( user : User ){

    await this.facturaService.deleteAllFacturas();
    const seedFacturas = initialData.facturas;

    const facturas: any[] = [];
    seedFacturas.forEach( factura => {
      facturas.push( this.facturaService.create(factura))
    });

    await Promise.all( facturas );

  }

   private async insertTaller( user : User ){

    await this.tallerService.deleteAllTaller();
    const seedTaller = initialData.taller;

    const talleres: any[] = [];
    seedTaller.forEach( taller => {
      talleres.push( this.tallerService.create(taller))
    });

    await Promise.all( talleres );

  }

}
