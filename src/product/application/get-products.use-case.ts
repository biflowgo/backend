import { ProductEntity } from '../domain/product.entity';
import { ProductRepository } from '../domain/product.repository';

export class GetProductsUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute(): Promise<ProductEntity[]> {
    return this.productRepository.findAll();
  }
}
