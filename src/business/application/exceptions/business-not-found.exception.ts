import { EntityNotFoundException } from 'src/shared/domain/entity-not-found.exception';

export class BusinessNotFoundException extends EntityNotFoundException {
    constructor(message: string) {
        super(message);
        this.name = 'BusinessNotFoundException';
    }
}
