import { Module } from '@nestjs/common';
import { AppModule } from '../app.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Anime } from './animes.entity.js';
import { AnimesService } from './animes.service.js';
import { AnimesController } from './animes.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([Anime])],
  providers: [AnimesService],
  controllers: [AnimesController]
})
export class AnimesModule {}