import { ProductEntity } from '../../domain/product.entity';
import { ProductRepository } from '../../domain/product.repository';
import { ProductNotFoundException } from '../exceptions/product-not-found.exception';

export class ProductFinder {
  constructor(private readonly productRepository: ProductRepository) {}

  async findOneById(id: string): Promise<ProductEntity> {
    const product = await this.productRepository.findById(id);

    if (!product) {
      throw new ProductNotFoundException();
    }

    return product;
  }
}
