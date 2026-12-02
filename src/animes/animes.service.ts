import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Anime } from './animes.entity.js';

type DadosCadastro = Pick<
  Anime,
  'titulo' | 'genero' | 'episodios' | 'ano' | 'nota' | 'status'
>;

type DadosAtualizacao = Partial<DadosCadastro>;

@Injectable()
export class AnimesService {
  constructor(
    @InjectRepository(Anime)
    private readonly animeRepository: Repository<Anime>,
  ) {}

  private validarTexto(valor: unknown, campo: string): string {
    if (typeof valor !== 'string' || !valor.trim()) {
      throw new BadRequestException(`${campo} deve ser um texto não vazio`);
    }
    return valor.trim();
  }

  private validarNota(nota: unknown): number {
    if (typeof nota !== 'number' || Number.isNaN(nota) || nota < 0 || nota > 10) {
      throw new BadRequestException('A nota deve ser um número entre 0 e 10');
    }
    return nota;
  }

  async listar(genero?: string): Promise<Anime[]> {
    const animes = await this.animeRepository.find();
    if (genero && genero.trim()) {
      return animes.filter(
        (anime) => anime.genero.toLowerCase() === genero.trim().toLowerCase(),
      );
    }
    return animes;
  }

  async listarEmLancamento(): Promise<Anime[]> {
    const animes = await this.animeRepository.find();
    return animes.filter((anime) => anime.status === 'Em lançamento');
  }

  async listarMelhoresNotas(): Promise<Anime[]> {
    const animes = await this.animeRepository.find();
    return animes.filter((anime) => Number(anime.nota) > 8);
  }

  async buscarPorId(id: number): Promise<Anime> {
    const anime = await this.animeRepository.findOneBy({ id });
    if (!anime) {
      throw new NotFoundException('Anime não encontrado');
    }
    return anime;
  }

  cadastrar(dados: DadosCadastro): Promise<Anime> {
    const anime = this.animeRepository.create({
      titulo: this.validarTexto(dados?.titulo, 'titulo'),
      genero: this.validarTexto(dados?.genero, 'genero'),
      episodios: dados?.episodios,
      ano: dados?.ano,
      nota: this.validarNota(dados?.nota),
      status: dados?.status ? this.validarTexto(dados.status, 'status') : 'Em lançamento',
    });

    return this.animeRepository.save(anime);
  }

  async atualizar(id: number, dados: DadosAtualizacao): Promise<Anime> {
    const anime = await this.buscarPorId(id);

    if (dados.titulo !== undefined) {
      anime.titulo = this.validarTexto(dados.titulo, 'titulo');
    }
    if (dados.genero !== undefined) {
      anime.genero = this.validarTexto(dados.genero, 'genero');
    }
    if (dados.episodios !== undefined) {
      anime.episodios = dados.episodios;
    }
    if (dados.ano !== undefined) {
      anime.ano = dados.ano;
    }
    if (dados.nota !== undefined) {
      anime.nota = this.validarNota(dados.nota);
    }
    if (dados.status !== undefined) {
      anime.status = this.validarTexto(dados.status, 'status');
    }

    return this.animeRepository.save(anime);
  }

  async remover(id: number) {
    const anime = await this.buscarPorId(id);
    await this.animeRepository.remove(anime);
    return {
      mensagem: 'Anime excluído com sucesso',
    };
  }
}