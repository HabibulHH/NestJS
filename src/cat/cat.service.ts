import { Injectable } from '@nestjs/common';

@Injectable()
export class CatService {
    getCats(): string {     
        return 'This action returns all cats from CatService';
    }
}
