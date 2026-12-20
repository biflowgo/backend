import { ProductEntity } from '../domain/product.entity';
import { ProductFinder } from './finder/product.finder';

export class GetProductUseCase {
  constructor(private readonly productFinder: ProductFinder) {}

  async execute(id: string): Promise<ProductEntity> {
    return this.productFinder.findOneById(id);
  }
}
