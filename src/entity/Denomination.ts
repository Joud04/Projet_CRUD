import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Enterprise } from "./Entreprise";

@Entity()
export class Denomination {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    language: string;

    @Column()
    name: string;

    @ManyToOne(() => Enterprise, (enterprise) => enterprise.denominations, {
        onDelete: 'CASCADE'
    })
    @JoinColumn({ name: "enterpriseNumber" })
    enterprise: Enterprise;
}