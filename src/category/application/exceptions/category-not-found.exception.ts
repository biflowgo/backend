import { EntityNotFoundException } from 'src/shared/domain/entity-not-found.exception';

export class CategoryNotFoundException extends EntityNotFoundException {
  constructor() {
    super('Category not found');
    this.name = 'CategoryNotFoundException';
  }
}
