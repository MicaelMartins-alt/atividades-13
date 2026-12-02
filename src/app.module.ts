import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Anime } from './animes/animes.entity.js';
import { AnimesModule } from './animes/animes.module.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: '12345678',
    database: 'Animes',
    entities: [Anime],
    synchronize: true,
    logging: true,
  }),
  AnimesModule,
  ],
})
export class AppModule {}