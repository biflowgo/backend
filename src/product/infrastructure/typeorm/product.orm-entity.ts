import { Column, Entity, Index, PrimaryColumn } from 'typeorm';
import { RecordStatus } from 'src/shared/domain/record-status.enum';

@Entity('product')
export class ProductOrmEntity {
  @PrimaryColumn()
  id: string;

  @Index()
  @Column()
  businessId: string;

  @Index()
  @Column({ type: 'varchar', nullable: true })
  categoryId?: string | null;

  @Column()
  name: string;

  @Column({ type: 'varchar', nullable: true })
  description?: string | null;

  // pg returns numeric columns as strings.
  @Column({
    type: 'numeric',
    precision: 12,
    scale: 2,
    transformer: {
      to: (value?: number) => value,
      from: (value: string) => Number(value),
    },
  })
  price: number;

  @Column({ type: 'int', default: 0 })
  stock: number;

  @Column({ type: 'varchar', nullable: true })
  image?: string | null;

  @Column({ type: 'enum', enum: RecordStatus, default: RecordStatus.ACTIVE })
  status: RecordStatus;

  @Column({ type: 'timestamptz', nullable: true })
  deletedAt: Date | null;
}
