import { ProductRepository } from '../domain/product.repository';
import { ProductFinder } from './finder/product.finder';

export class DeleteProductUseCase {
  constructor(
    private readonly productFinder: ProductFinder,
    private readonly productRepository: ProductRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const product = await this.productFinder.findOneById(id);
    return this.productRepository.update(product.delete());
  }
}
