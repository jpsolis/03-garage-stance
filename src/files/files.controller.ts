import { Controller, Post, UploadedFile, UseInterceptors, BadRequestException, Get, Param, Res } from '@nestjs/common';
import { FilesService } from './files.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import type { Response } from 'express';


import { fileFilter, fileNamer } from './helpers';
import { ConfigService } from '@nestjs/config';


@Controller('files')
export class FilesController {
  constructor(
    private readonly filesService: FilesService,
    private readonly configService: ConfigService,
  ) {}

  
  @Get('reparacion/:imageName')
  findReparacionImage(
    @Res() res: Response,
    @Param('imageName') imageName: string
  ){

    const path = this.filesService.getStaticProductImage( imageName );
    
    res.sendFile(path)
  }

  @Post('reparacion')

  @UseInterceptors(FileInterceptor('file', { 
    fileFilter: fileFilter,
    storage: diskStorage({
      destination: './static/reparacion/uploads',
      filename: fileNamer

      
    })
  }))
  uploadReparacionImage(
    @UploadedFile() file: Express.Multer.File ,
  ){


    if(! file ){
      throw new BadRequestException('Asegurese que el archivo es una imagen...')
    }

    const secureUrl =  `${this.configService.get('HOST_API')}/files/reparacion/${file.filename}`;

    return {
      secureUrl
    }
  }

}
 