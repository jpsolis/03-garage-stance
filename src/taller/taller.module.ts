import { Module } from '@nestjs/common';
import { TallerService } from './taller.service';
import { TallerController } from './taller.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Taller } from './entities/taller.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  controllers: [TallerController],
  providers: [TallerService],
  imports: [
    TypeOrmModule.forFeature([Taller]),
    AuthModule,
  ],
  exports: [
    TallerService
  ]
})
export class TallerModule {}
