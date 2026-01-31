import { Module } from '@nestjs/common';
import { FacturaService } from './factura.service';
import { FacturaController } from './factura.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from 'src/auth/auth.module';
import { Factura } from './entities/factura.entity';

@Module({
  controllers: [FacturaController],
  providers: [FacturaService],
  imports: [
    TypeOrmModule.forFeature([Factura]), AuthModule  
  ],
  exports: [
    FacturaService
  ]
})

export class FacturaModule {}
