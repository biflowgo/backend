import { Column, Entity, PrimaryColumn } from "typeorm";
import { RecordStatus } from "src/shared/domain/record-status.enum";

@Entity('business')
export class BusinessOrmEntity {

    @PrimaryColumn()
    id: string;

    @Column()
    name: string;

    @Column({ nullable: true })
    description?: string;

    @Column({ nullable: true })
    address?: string;

    @Column({ nullable: true })
    phone?: string;
    
    @Column()
    email: string;

    @Column({ nullable: true })
    logo?: string;

    @Column({ type: 'enum', enum: RecordStatus, default: RecordStatus.ACTIVE })
    status: RecordStatus;

    @Column({ type: 'timestamptz', nullable: true })
    deletedAt: Date | null;
}