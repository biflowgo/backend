import { CategoryEntity } from './category.entity';

export abstract class CategoryRepository {
  abstract findById(id: string): Promise<CategoryEntity | null>;
  abstract findAll(): Promise<CategoryEntity[]>;
  abstract save(category: CategoryEntity): Promise<void>;
  abstract update(category: CategoryEntity): Promise<void>;
}
