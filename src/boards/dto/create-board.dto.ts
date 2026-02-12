import { IsNotEmpty , IsString , IsOptional } from "class-validator";

export class boardsDto{
    @IsNotEmpty()
    @IsString()
    title: string;

    @IsOptional()
    @IsString()
    description: string;
}