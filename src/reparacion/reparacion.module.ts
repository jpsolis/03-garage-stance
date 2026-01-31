import { Module } from '@nestjs/common';
import { ReparacionService } from './reparacion.service';
import { ReparacionController } from './reparacion.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Reparacion, ReparacionDetalle } from './entities';
import { AuthModule } from 'src/auth/auth.module';


@Module({
  controllers: [ReparacionController],
  providers: [ReparacionService],
  imports: [
    TypeOrmModule.forFeature([Reparacion, ReparacionDetalle]),
    AuthModule,
  ],
  exports: [
    ReparacionService
  ]
})
export class ReparacionModule {}
