import { BadRequestException, Injectable, InternalServerErrorException, Logger, NotFoundException } from '@nestjs/common';
import { CreateVehiculoDto } from './dto/create-vehiculo.dto';
import { UpdateVehiculoDto } from './dto/update-vehiculo.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Vehiculo } from './entities/vehiculo.entity';
import { User } from 'src/auth/entities/user.entity';

@Injectable()
export class VehiculoService {

  private readonly logger = new Logger('VehiculoService');

  constructor(
    @InjectRepository(Vehiculo)
    private vehiculoRepository: Repository<Vehiculo>,
    private readonly dataSource: DataSource,
  ){}

  async create(createVehiculoDto: CreateVehiculoDto) {
    try {
      const vehiculo = this.vehiculoRepository.create(createVehiculoDto);
      await this.vehiculoRepository.save(vehiculo);
    } catch (error) {
      
    }
  }

  findAll(): Promise<Vehiculo[]> {
       return this.vehiculoRepository.find();
  }

  findOne(id: number): Promise<Vehiculo | null> {
    return this.vehiculoRepository.findOneBy({id});
  }

  async update( id: number, updateVehiculoDto: UpdateVehiculoDto, user : User ) {
    const { ...toUpdate } = updateVehiculoDto;

    const vehiculo = await this.vehiculoRepository.preload({ id, ...toUpdate });
    if( !vehiculo ) throw new NotFoundException(`Vehículo con id: ${ id } no encontrado`);


    // Create query runner
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();



    try {
    await queryRunner.manager.save( vehiculo );
    await queryRunner.commitTransaction();
    await queryRunner.release();

    return this.findOnePlain( id );
    } catch( error ){
      await queryRunner.rollbackTransaction();
      await queryRunner.release();
      this.handleDBExceptions(error);
    }

  
  }

  async findOnePlain( term: number ) {
    const { ...rest } = await this.findOne( term );
    return {
      ...rest,
    }
  }


   async remove(id: number): Promise<void> {
    await this.vehiculoRepository.delete(id);
  }

    private handleDBExceptions(error: any){
      if(error.code === '23505')
        throw new BadRequestException(error.detail);
  
      this.logger.error(error)
      throw new InternalServerErrorException('Unexpected error, check server logs');
    }

    async deleteAllVehiculos(){
    const query = this.vehiculoRepository.createQueryBuilder('vehiculo');

    try {
      return await query
        .delete()
        .where({})
        .execute();
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }
}
