import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { VehiculoService } from './vehiculo.service';
import { CreateVehiculoDto } from './dto/create-vehiculo.dto';
import { UpdateVehiculoDto } from './dto/update-vehiculo.dto';
import { ValidRoles } from '../auth/interfaces';
import { Auth, GetUser } from '../auth/decorators';
import { User } from 'src/auth/entities/user.entity';

@Controller('vehiculo')
export class VehiculoController {
  constructor(private readonly vehiculoService: VehiculoService) {}

  @Post()
  @Auth(ValidRoles.admin)
  create(@Body() createVehiculoDto: CreateVehiculoDto) {
    return this.vehiculoService.create(createVehiculoDto);
  }

  @Get()
  findAll() {
    return this.vehiculoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.vehiculoService.findOne(+id);
  }

  @Patch(':id')
  @Auth(ValidRoles.admin)
  update(
    @Param('id') id: string,
    @Body() updateVehiculoDto: UpdateVehiculoDto,
    @GetUser() user : User,
  ) {
    return this.vehiculoService.update(+id, updateVehiculoDto, user);
  }

  @Delete(':id')
  @Auth(ValidRoles.admin)
  remove(
    @Param('id') id: string,
    @GetUser() user : User,) {
    return this.vehiculoService.remove(+id);
  }
}
