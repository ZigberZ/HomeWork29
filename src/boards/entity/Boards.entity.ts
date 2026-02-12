import { Entity ,PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Boardsentities{
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column()
    description: string;
}