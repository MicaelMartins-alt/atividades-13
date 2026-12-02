import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
} from 'typeorm';

@Entity ('animes')
export class Anime {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({length: 50})
    titulo!: string;

    @Column({length: 100})
    genero!: string;

    @Column({type: 'int'})
    episodios!: number;

    @Column({type: 'int'})
    ano!: number;

    @Column({type: 'decimal'})
    nota!: number;
    
    @Column({ length: 50, default: 'Em lançamento'})
    status!: string;
}