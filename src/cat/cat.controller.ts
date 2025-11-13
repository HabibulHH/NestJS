import { Body, Controller, Get, Header, HttpCode, Post, Req, Res } from '@nestjs/common';
import { log } from 'console';
import type { Request, Response } from 'express';
import { CatService } from './cat.service';


export class CreateCatDto {
    name: string;
    age: number;
    breed: string;
}

@Controller('cat')
export class CatController {

    constructor(private catService:CatService) {
        
    }    

    @Get('/all')
    findAll(@Req() request: Request, @Res() response: Response): Response {
        console.log(request);
        return response.send('All Cats');
    }

    @Post('/create')
    @HttpCode(202)
    @Header('Cache-Control', 'no-store')
    createCat(@Req() request: Request, @Res() response: Response): Response {
        console.log(request);
        return response.send('Cat Created');
    }


    @Post()
    async create(@Body() createCatDto: CreateCatDto) {
        console.log(createCatDto);
        return 'This action adds a new cat';
    }


}


