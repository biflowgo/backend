import { EntityNotFoundException } from 'src/shared/domain/entity-not-found.exception';

export class ProductNotFoundException extends EntityNotFoundException {
  constructor() {
    super('Product not found');
    this.name = 'ProductNotFoundException';
  }
}
