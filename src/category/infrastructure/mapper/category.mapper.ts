import { CategoryEntity } from '../../domain/category.entity';
import { CategoryOrmEntity } from '../typeorm/category.orm-entity';

export class CategoryMapper {
  static toDomain(orm: CategoryOrmEntity): CategoryEntity {
    return new CategoryEntity({ ...orm });
  }

  static toOrm(category: CategoryEntity): CategoryOrmEntity {
    const orm = new CategoryOrmEntity();
    Object.assign(orm, category.props);
    return orm;
  }
}
