import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Enterprise } from "./Entreprise";

@Entity()
export class Activity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    naceCode: string;

    @Column({ nullable: true })
    classification: string;

    @ManyToOne(() => Enterprise, (enterprise) => enterprise.activities, {
        onDelete: 'CASCADE'
    })
    @JoinColumn({ name: "enterpriseNumber" })
    enterprise: Enterprise;
}