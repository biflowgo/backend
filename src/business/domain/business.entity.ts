import { EditableStatus, RecordStatus } from 'src/shared/domain/record-status.enum';
import { omitUndefined } from 'src/shared/utils/omit-undefined';

export interface BusinessEntityProps {
    id: string,
    name: string,
    description?: string,
    address?: string,
    phone?: string,
    email: string,
    logo?: string,
    status: RecordStatus,
    deletedAt: Date | null
}

export type CreateBusinessProps = Omit<BusinessEntityProps, 'status' | 'deletedAt'>;

export type UpdateBusinessProps = Partial<Omit<CreateBusinessProps, 'id'>> & { status?: EditableStatus };

export class BusinessEntity {

    constructor(
        public readonly businessEntityProps: BusinessEntityProps
    ){}

    static create(props: CreateBusinessProps): BusinessEntity {
        const { id, name, description, address, phone, email, logo } = props;

        if(!id){
            throw new Error('ID is required');
        }

        if(!name){
            throw new Error('Name is required');
        }

        if(!email || email.trim() === '' || !email.includes('@') && !email.includes('.') || email.length <= 6){
            throw new Error('Email is required');
        }

        return new BusinessEntity({ id, name, description, address, phone, email, logo, status: RecordStatus.ACTIVE, deletedAt: null });
    }


    update(changes: UpdateBusinessProps): BusinessEntity {
        const { name, email } = changes;

        if(name !== undefined && name.trim() === ''){
            throw new Error('Name is required');
        }

        if(email !== undefined && (email.trim() === '' || !email.includes('@') && !email.includes('.') || email.length <= 6)){
            throw new Error('Email is required');
        }

        return new BusinessEntity({ ...this.businessEntityProps, ...omitUndefined(changes) });
    }

    delete(): BusinessEntity {
        return new BusinessEntity({
            ...this.businessEntityProps,
            status: RecordStatus.DELETED,
            deletedAt: new Date()
        });
    }

    static createFromRegister(props: Omit<CreateBusinessProps, 'id'>): BusinessEntity{
        const { name, description, address, phone, email, logo } = props;

        if(!name){
            throw new Error('Name is required');
        }

        if(!email || email.trim() === '' || !email.includes('@') && !email.includes('.') || email.length <= 6){
            throw new Error('Email is required');
        }

        if(!phone || phone.trim() === '' || phone.length < 7){
            throw new Error('Phone is required');
        }

        return new BusinessEntity({ id: crypto.randomUUID(), name, description, address, phone, email, logo, status: RecordStatus.ACTIVE, deletedAt: null });
    }
}