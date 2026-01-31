import { Module } from '@nestjs/common';
import { VehiculoModule } from './vehiculo/vehiculo.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { DataSource } from 'typeorm';
import { Vehiculo } from './vehiculo/entities/vehiculo.entity';
import { ReparacionModule } from './reparacion/reparacion.module';
import { Reparacion } from './reparacion/entities/reparacion.entity';
import { CommonModule } from './common/common.module';
import { SeedModule } from './seed/seed.module';
import { FilesModule } from './files/files.module';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { User } from './auth/entities/user.entity';
import { ClienteModule } from './cliente/cliente.module';
import { Cliente } from './cliente/entities/cliente.entity';
import { Factura } from './factura/entities/factura.entity';
import { FacturaModule } from './factura/factura.module';
import { TallerModule } from './taller/taller.module';
import { Taller } from './taller/entities/taller.entity';




@Module({
  imports: [VehiculoModule, 
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'Mon.chi2020.2025',
      database: 'db_garage_stance',
      entities: [Vehiculo, Reparacion, User, Cliente, Factura, Taller],
      autoLoadEntities: true,
    
      /* Warning Setting synchronize: true shouldn't be used in production - otherwise you can lose production data.*/
      synchronize: true, 
    }),
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..','public'),
    }),

    ReparacionModule,

    CommonModule,

    SeedModule,

    FilesModule,

    AuthModule,

    ClienteModule,

    FacturaModule,

    TallerModule

  ],
  controllers: [],
  providers: [],
  exports:[]
})
export class AppModule {
  constructor(private dataSource: DataSource){}
}
