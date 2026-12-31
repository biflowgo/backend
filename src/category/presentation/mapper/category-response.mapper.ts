import { CategoryEntity } from '../../domain/category.entity';
import { CategoryResource } from '../dto/response/category.resource';

export class CategoryResponseMapper {
  static toResource(category: CategoryEntity): CategoryResource {
    const { props } = category;

    return {
      id: props.id,
      businessId: props.businessId,
      name: props.name,
      description: props.description ?? null,
      status: props.status,
      deletedAt: props.deletedAt,
    };
  }
}
