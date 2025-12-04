import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Enterprise } from "./Entreprise";

@Entity()
export class Establishment {
    @PrimaryColumn()
    establishmentNumber: string;

    @Column({ nullable: true })
    startDate: string;

    @ManyToOne(() => Enterprise, (enterprise) => enterprise.establishments, {
        onDelete: 'CASCADE'
    })
    @JoinColumn({ name: "enterpriseNumber" })
    enterprise: Enterprise;
}