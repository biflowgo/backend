import { ProductEntity } from '../../domain/product.entity';
import { ProductOrmEntity } from '../typeorm/product.orm-entity';

export class ProductMapper {
  static toDomain(orm: ProductOrmEntity): ProductEntity {
    return new ProductEntity({ ...orm });
  }

  static toOrm(product: ProductEntity): ProductOrmEntity {
    const orm = new ProductOrmEntity();
    Object.assign(orm, product.props);
    return orm;
  }
}
