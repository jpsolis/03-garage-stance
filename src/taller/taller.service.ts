import { BadRequestException, Injectable, InternalServerErrorException, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Taller } from './entities/taller.entity';
import { CreateTallerDto } from './dto/create-taller.dto';
import { User } from 'src/auth/entities/user.entity';
import { UpdateTallerDto } from './dto/update-taller.dto';

@Injectable()
export class TallerService {

private readonly logger = new Logger('TallerService');


  constructor(
    @InjectRepository(Taller)
    private tallerRepository: Repository<Taller>,
    private readonly dataSource: DataSource,
  ){}

  async create(createTallerDto: CreateTallerDto) {
    try {
      const taller = this.tallerRepository.create(createTallerDto);
      await this.tallerRepository.save(taller);
    } catch (error) {
      
    }
  }

  findAll(): Promise<Taller[]> {
       return this.tallerRepository.find();
  }

  findOne(id: number): Promise<Taller | null> {
    return this.tallerRepository.findOneBy({id});
  }

  async update( id: number, updateTallerDto: UpdateTallerDto, user : User ) {
    const { ...toUpdate } = updateTallerDto;

    const taller = await this.tallerRepository.preload({ id, ...toUpdate });
    if( !taller ) throw new NotFoundException(`Taller con id: ${ id } no encontrado`);


    // Create query runner
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();



    try {
    await queryRunner.manager.save( taller );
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
    await this.tallerRepository.delete(id);
  }

    private handleDBExceptions(error: any){
      if(error.code === '23505')
        throw new BadRequestException(error.detail);
  
      this.logger.error(error)
      throw new InternalServerErrorException('Unexpected error, check server logs');
    }

    async deleteAllTaller(){
    const query = this.tallerRepository.createQueryBuilder('taller');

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
