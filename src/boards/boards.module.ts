import { Module } from '@nestjs/common';
import { BoardsService } from './boards.service';
import { BoardsController } from './boards.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Boardsentities } from './entity/Boards.entity';

@Module({
  providers: [BoardsService],
  controllers: [BoardsController],
  imports: [TypeOrmModule.forFeature([Boardsentities])],
  exports: [TypeOrmModule]
})
export class BoardsModule {}
