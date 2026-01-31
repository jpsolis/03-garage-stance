import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ReparacionService } from './reparacion.service';
import { CreateReparacionDto } from './dto/create-reparacion.dto';
import { UpdateReparacionDto } from './dto/update-reparacion.dto';
import { PaginationDto } from '../common/dtos/pagination.dto';
import { Auth, GetUser } from '../auth/decorators';
import { ValidRoles } from '../auth/interfaces';
import { User } from '../auth/entities/user.entity';

@Controller('reparacion')
export class ReparacionController {
  constructor(private readonly reparacionService: ReparacionService) {}

  @Post()
  @Auth(ValidRoles.admin)
  create(
    @Body() createReparacionDto: CreateReparacionDto,
    @GetUser() user: User,
  ) {
    return this.reparacionService.create(createReparacionDto, user );
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.reparacionService.findAll(paginationDto);
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.reparacionService.findOne(+id);
  }

  @Patch(':id')
  @Auth(ValidRoles.admin)
  update(
    @Param('id') id: string,
    @Body() updateReparacionDto: UpdateReparacionDto,
    @GetUser() user: User,
  ) {
    return this.reparacionService.update(+id, updateReparacionDto, user);
  }

  @Delete(':id')
  @Auth( ValidRoles.admin )
  remove(@Param('id') id: number) {
    return this.reparacionService.remove(id);
  }
}
