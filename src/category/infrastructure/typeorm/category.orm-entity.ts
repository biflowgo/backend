import { Column, Entity, Index, PrimaryColumn } from 'typeorm';
import { RecordStatus } from 'src/shared/domain/record-status.enum';

@Entity('category')
export class CategoryOrmEntity {
  @PrimaryColumn()
  id: string;

  @Index()
  @Column()
  businessId: string;

  @Column()
  name: string;

  @Column({ type: 'varchar', nullable: true })
  description?: string | null;

  @Column({ type: 'enum', enum: RecordStatus, default: RecordStatus.ACTIVE })
  status: RecordStatus;

  @Column({ type: 'timestamptz', nullable: true })
  deletedAt: Date | null;
}
