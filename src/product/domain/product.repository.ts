import { ProductEntity } from './product.entity';

export abstract class ProductRepository {
  abstract findById(id: string): Promise<ProductEntity | null>;
  abstract findAll(): Promise<ProductEntity[]>;
  abstract save(product: ProductEntity): Promise<void>;
  abstract update(product: ProductEntity): Promise<void>;
}
