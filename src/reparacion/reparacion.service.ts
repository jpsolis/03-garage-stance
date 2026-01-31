import { BadRequestException, Injectable, InternalServerErrorException, Logger, NotFoundException, Param } from '@nestjs/common';
import { CreateReparacionDto } from './dto/create-reparacion.dto';
import { UpdateReparacionDto } from './dto/update-reparacion.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { PaginationDto } from '../common/dtos/pagination.dto';
import { Reparacion, ReparacionDetalle } from './entities';
import { User } from '../auth/entities/user.entity';

@Injectable()
export class ReparacionService {

  private readonly logger = new Logger('ReparacionService');

  constructor(
    @InjectRepository(Reparacion)
    private readonly reparacionRepository: Repository<Reparacion>,

    @InjectRepository(ReparacionDetalle)
    private readonly reparacionDetalleRepository: Repository<ReparacionDetalle>,

    private readonly dataSource: DataSource,

  ){}

  async create(createReparacionDto: CreateReparacionDto, user: User) {
   try {

    const { imagenes = [], ...reparacionDetalle } = createReparacionDto;
    
      const reparacion = this.reparacionRepository.create({
        ...reparacionDetalle,
        imagenes: imagenes.map(imagen => this.reparacionDetalleRepository.create({ url: imagen })),
        user,
      });

      await this.reparacionRepository.save( reparacion ) ;
      return {...reparacion, imagenes };

   } catch (error) {

      this.handleDBExceptions(error);
   }
   
  }

  async findAll(paginationDto: PaginationDto){

    const {limit = 10, offset = 0} = paginationDto; 

      const reparacion = await this.reparacionRepository.find({
        take: limit,
        skip: offset,
        relations:{
          imagenes: true,
        }
      })

      return reparacion.map((reparacion) => ({
        ...reparacion,
        imagenes: reparacion.imagenes?.map( img => img.url )
      }))
  }

  async findOne(@Param('id') id: number) {
    const reparacion = await this.reparacionRepository.findOneBy({id});
    if(!reparacion)
      throw new NotFoundException(`Reparación con id ${ id } no encontrado`)
    return reparacion;
  }
  // async findOnePlain(term: string){
  //   const { imagenes = [], ...rest } = await this.findOne( term );
  //   return {
  //     ...rest,
  //     imagenes: imagenes.map( imagenes => imagenes.url)
  //   }
  // }

  async update(id: number, updateReparacionDto: UpdateReparacionDto, user: User) {
    const { imagenes, ...toUpdate} = updateReparacionDto;

    const reparacion = await this.reparacionRepository.preload({ id,...toUpdate });

    if(!reparacion) throw new NotFoundException(`Reparación con id: ${id} no encontrado`);

    // Create query runner
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {

      if(imagenes)
      {
        await queryRunner.manager.delete( ReparacionDetalle, { reparacion: { id } })
      
        reparacion.imagenes = imagenes.map( 
          imagenes => this.reparacionDetalleRepository.create( {url: imagenes })
        )
      }else{

      }

      reparacion.user = user;

      await queryRunner.manager.save( reparacion );

     // await this.reparacionRepository.save(reparacion);

      await queryRunner.commitTransaction();
      await queryRunner.release();

      return this.findOne(id);
    } catch (error) {

        await queryRunner.rollbackTransaction();
        await queryRunner.release();
        this.handleDBExceptions(error);
    }   
  }

  async remove(id: number) {
    const reparacion = await this.findOne(id);
    await this.reparacionRepository.remove(reparacion);
  }

  private handleDBExceptions(error: any){
    if(error.code === '23505')
      throw new BadRequestException(error.detail);

    this.logger.error(error)
    throw new InternalServerErrorException('Unexpected error, check server logs');
  }

  async deleteAllReparaciones(){
    const query = this.reparacionRepository.createQueryBuilder('reparacion');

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
