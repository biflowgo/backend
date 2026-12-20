import { RecordStatus } from 'src/shared/domain/record-status.enum';

export class ProductResource {
  id: string;
  businessId: string;
  categoryId: string | null;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  image: string | null;
  status: RecordStatus;
  deletedAt: Date | null;
}
