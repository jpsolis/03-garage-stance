import { Module } from '@nestjs/common';
import { SeedService } from './seed.service';
import { SeedController } from './seed.controller';
import { ReparacionModule } from '../reparacion/reparacion.module';
import { AuthModule } from '../auth/auth.module';
import { VehiculoModule } from '../vehiculo/vehiculo.module';
import { ClienteModule } from 'src/cliente/cliente.module';
import { FacturaModule } from 'src/factura/factura.module';
import { TallerModule } from 'src/taller/taller.module';

@Module({
  controllers: [SeedController],
  providers: [SeedService],
  imports: [
    ReparacionModule, 
    AuthModule,
    VehiculoModule, 
    ClienteModule,
    FacturaModule, 
    TallerModule
  ]
})
export class SeedModule {}
