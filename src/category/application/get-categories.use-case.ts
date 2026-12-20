import { CategoryEntity } from '../domain/category.entity';
import { CategoryRepository } from '../domain/category.repository';

export class GetCategoriesUseCase {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async execute(): Promise<CategoryEntity[]> {
    return this.categoryRepository.findAll();
  }
}
