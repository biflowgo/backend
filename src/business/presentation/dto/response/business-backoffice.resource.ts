import { RecordStatus } from 'src/shared/domain/record-status.enum';

export class BusinessBackofficeResource {
    id: string;
    name: string;
    description: string | null;
    address: string | null;
    phone: string | null;
    email: string;
    logo: string | null;
    status: RecordStatus;
    deletedAt: Date | null;
}
