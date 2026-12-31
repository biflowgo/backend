import { RecordStatus } from 'src/shared/domain/record-status.enum';
import { ProductEntity } from '../domain/product.entity';
import { ProductRepository } from '../domain/product.repository';

export class InMemoryProductRepository implements ProductRepository {
  private readonly products: Record<string, ProductEntity> = {};

  async findById(id: string): Promise<ProductEntity | null> {
    return (
      (await this.findAll()).find((product) => product.props.id === id) ?? null
    );
  }

  findAll(): Promise<ProductEntity[]> {
    return Promise.resolve(
      Object.values(this.products).filter(
        (product) => product.props.status !== RecordStatus.DELETED,
      ),
    );
  }

  save(product: ProductEntity): Promise<void> {
    this.products[product.props.id] = product;
    return Promise.resolve();
  }

  update(product: ProductEntity): Promise<void> {
    return this.save(product);
  }
}
