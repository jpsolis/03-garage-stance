import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { FacturaService } from './factura.service';
import { Auth, GetUser } from 'src/auth/decorators';
import { ValidRoles } from 'src/auth/interfaces';
import { User } from 'src/auth/entities/user.entity';
import { CreateFacturaDto } from './dto/create-factura.dto';
import { UpdateFacturaDto } from './dto/update-factura.dto';

@Controller('factura')
export class FacturaController {
  constructor(private readonly facturaService: FacturaService) {}
  
    @Post()
    @Auth(ValidRoles.admin)
    create(@Body() createFacturaDto: CreateFacturaDto) {
      return this.facturaService.create(createFacturaDto);
    }
  
    @Get()
    findAll() {
      return this.facturaService.findAll();
    }
  
    @Get(':id')
    findOne(@Param('id') id: string) {
      return this.facturaService.findOne(+id);
    }
  
    @Patch(':id')
    @Auth(ValidRoles.admin)
    update(
      @Param('id') id: string,
      @Body() updateFacturaDto: UpdateFacturaDto,
      @GetUser() user : User,
    ) {
      return this.facturaService.update(+id, updateFacturaDto, user);
    }
  
    @Delete(':id')
    @Auth(ValidRoles.admin)
    remove(
      @Param('id') id: string,
      @GetUser() user : User,) {
      return this.facturaService.remove(+id);
    }
}
