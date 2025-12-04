import { Entity, PrimaryColumn, Column, OneToMany } from "typeorm";
import { Establishment } from "./Establishment";
import { Denomination } from "./Denomination";
import { Activity } from "./Activity";

@Entity()
export class Enterprise {
    @PrimaryColumn()
    enterpriseNumber: string;

    @Column({ nullable: true })
    status: string;

    @Column({ nullable: true })
    juridicalForm: string;

    @Column({ nullable: true })
    startDate: string;

    @OneToMany(() => Denomination, (deno) => deno.enterprise, { 
        cascade: true, 
        onDelete: 'CASCADE' 
    })
    denominations: Denomination[];

    @OneToMany(() => Establishment, (est) => est.enterprise, { 
        cascade: true, 
        onDelete: 'CASCADE' 
    })
    establishments: Establishment[];

    @OneToMany(() => Activity, (act) => act.enterprise, { 
        cascade: true, 
        onDelete: 'CASCADE' 
    })
    activities: Activity[];

} // <--- CETTE ACCOLADE EST CRUCIALE