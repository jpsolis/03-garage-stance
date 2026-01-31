import { join } from 'path';

import { BadRequestException, Injectable } from '@nestjs/common';
import { existsSync } from 'fs';



@Injectable()
export class FilesService {

    getStaticProductImage( imageName: string) {
    
        const path = join( __dirname, '../../static/reparacion/uploads', imageName);

        if( !existsSync(path) )
            throw new BadRequestException(`No se encuentra reparacion con la imagen ${imageName}`);

        return path;
    }

}
