import { RecordStatus } from 'src/shared/domain/record-status.enum';

export class CategoryResource {
  id: string;
  businessId: string;
  name: string;
  description: string | null;
  status: RecordStatus;
  deletedAt: Date | null;
}
