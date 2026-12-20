import { CategoryEntity } from '../domain/category.entity';
import { CategoryFinder } from './finder/category.finder';

export class GetCategoryUseCase {
  constructor(private readonly categoryFinder: CategoryFinder) {}

  async execute(id: string): Promise<CategoryEntity> {
    return this.categoryFinder.findOneById(id);
  }
}
