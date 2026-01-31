import { Module } from '@nestjs/common';
import { ClienteController } from './cliente.controller';
import { ClienteService } from './cliente.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cliente } from './entities/cliente.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  controllers: [ClienteController],
  providers: [ClienteService],
  imports: [
    TypeOrmModule.forFeature([Cliente]), AuthModule
  ],
  exports: [
    ClienteService
  ]
})
export class ClienteModule {}
