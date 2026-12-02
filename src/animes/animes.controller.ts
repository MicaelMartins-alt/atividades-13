import { Controller,
    Get,
    Post,
    Put,
    Delete,
    Body,
    Param,
    Query,
    ParseIntPipe
 } from '@nestjs/common';
import { AnimesService } from './animes.service.js';

@Controller('animes')
export class AnimesController {
    constructor(private readonly animesService: AnimesService) {}

    @Get()
    listar(@Query('genero') genero?: string) {
        return this.animesService.listar(genero);
    }

    @Get('lancamentos')
    listarEmLancamento() {
        return this.animesService.listarEmLancamento();
    }

    @Get('melhores_notas')
    listarMelhoresNotas() {
        return this.animesService.listarMelhoresNotas();
    }

    @Get (':id')
    buscarPorId(@Param('id', ParseIntPipe) id: number) {
        return this.animesService.buscarPorId(id);
    }

    @Post()
    cadastrar(
        @Body()
        dados: {
            titulo: string;
            genero: string;
            episodios: number;
            ano: number;
            nota: number;
            status: string;
        },
    ) {
        return this.animesService.cadastrar(dados);
    }

    @Put(':id')
    atualizar (
    @Param ('id', ParseIntPipe) id: number,
    @Body()
    dados: {
        titulo?: string;
        genero?: string;
        episodios?: number;
        ano?: number,
        nota?: number;
        status?: string;
    },
    ) {
        return this.animesService.atualizar(id, dados);
    }

    @Delete(':id')
    remover (@Param(':id', ParseIntPipe)id: number) {
        return this.animesService.remover(id);
    }
}