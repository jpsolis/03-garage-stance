import { BadRequestException, Injectable, InternalServerErrorException, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Factura } from './entities/factura.entity';
import { DataSource, Repository } from 'typeorm';
import { CreateFacturaDto } from './dto/create-factura.dto';
import { User } from 'src/auth/entities/user.entity';
import { UpdateFacturaDto } from './dto/update-factura.dto';

@Injectable()
export class FacturaService {
  private readonly logger = new Logger('FacturaService');

  constructor(
    @InjectRepository(Factura)
    private readonly facturaRepository: Repository<Factura>,

    private readonly dataSource: DataSource,
  ) {}

  async create(createFacturaDto: CreateFacturaDto) {
      try {
        const factura = this.facturaRepository.create(createFacturaDto);
        await this.facturaRepository.save(factura);
      } catch (error) {
        this.handleDBExceptions(error);
      }
    }
  
    findAll(): Promise<Factura[]> {
         return this.facturaRepository.find();
    }
  
    findOne(id: number): Promise<Factura | null> {
      return this.facturaRepository.findOneBy({id});
    }
  
    async update( id: number, updateFacturaDto: UpdateFacturaDto, user : User ) {
      const { ...toUpdate } = updateFacturaDto;
  
      const factura = await this.facturaRepository.preload({ id, ...toUpdate });
      if( !factura ) throw new NotFoundException(`Factura con id: ${ id } no encontrado`);
  
  
      // Create query runner
      const queryRunner = this.dataSource.createQueryRunner();
      await queryRunner.connect();
      await queryRunner.startTransaction();
  
  
  
      try {
      await queryRunner.manager.save( factura );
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
      await this.facturaRepository.delete(id);
    }
  
      private handleDBExceptions(error: any){
        if(error.code === '23505')
          throw new BadRequestException(error.detail);
    
        this.logger.error(error)
        throw new InternalServerErrorException('Unexpected error, check server logs');
      }
  
      async deleteAllFacturas(){
      const query = this.facturaRepository.createQueryBuilder('factura');
  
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
