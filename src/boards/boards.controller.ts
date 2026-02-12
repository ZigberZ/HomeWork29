import { Controller,Post,Get,Put,Delete,Body } from '@nestjs/common';
import { BoardsService } from './boards.service';
import { boardsDto } from './dto/create-board.dto';
import { Boardsentities } from './entity/Boards.entity';

@Controller('boards')
export class BoardsController {
    constructor(private readonly boardService: BoardsService){}

    @Post('create')
    async createBoard(@Body() dto: boardsDto): Promise<Boardsentities>{
        return this.boardService.createBoard(dto)
    }

    @Get('all')
    async getBoards(): Promise<Boardsentities[]>{
     return this.boardService.getallBoards()
    }
}
