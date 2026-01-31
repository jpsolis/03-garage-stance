import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { TallerService } from './taller.service';
import { Auth, GetUser } from 'src/auth/decorators';
import { ValidRoles } from 'src/auth/interfaces';
import { CreateTallerDto } from './dto/create-taller.dto';
import { User } from 'src/auth/entities/user.entity';
import { UpdateTallerDto } from './dto/update-taller.dto';

@Controller('taller')
export class TallerController {
  constructor(private readonly tallerService: TallerService) {}
  
    @Post()
    @Auth(ValidRoles.admin)
    create(@Body() createTallerDto: CreateTallerDto) {
      return this.tallerService.create(createTallerDto);
    }
  
    @Get()
    findAll() {
      return this.tallerService.findAll();
    }
  
    @Get(':id')
    findOne(@Param('id') id: string) {
      return this.tallerService.findOne(+id);
    }
  
    @Patch(':id')
    @Auth(ValidRoles.admin)
    update(
      @Param('id') id: string,
      @Body() updateTallerDto: UpdateTallerDto,
      @GetUser() user : User,
    ) {
      return this.tallerService.update(+id, updateTallerDto, user);
    }
  
    @Delete(':id')
    @Auth(ValidRoles.admin)
    remove(
      @Param('id') id: string,
      @GetUser() user : User,) {
      return this.tallerService.remove(+id);
    }

  
}
