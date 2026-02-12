import { Injectable , NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Boardsentities } from './entity/Boards.entity';
import { boardsDto } from './dto/create-board.dto';

@Injectable()
export class BoardsService {
    constructor(@InjectRepository(Boardsentities) private readonly Boardsentities: Repository<Boardsentities>){}

    async createBoard(dto: boardsDto){
        const boards = this.Boardsentities.create(dto);
        return this.Boardsentities.save(boards);
    }

    async getallBoards(){
        return this.Boardsentities.find();
    }
}
