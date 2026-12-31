import { ProductEntity } from '../../domain/product.entity';
import { ProductResource } from '../dto/response/product.resource';

export class ProductResponseMapper {
  static toResource(product: ProductEntity): ProductResource {
    const { props } = product;

    return {
      id: props.id,
      businessId: props.businessId,
      categoryId: props.categoryId ?? null,
      name: props.name,
      description: props.description ?? null,
      price: props.price,
      stock: props.stock,
      image: props.image ?? null,
      status: props.status,
      deletedAt: props.deletedAt,
    };
  }
}
