import { CategoryRepository } from '../domain/category.repository';
import { CategoryFinder } from './finder/category.finder';

export class DeleteCategoryUseCase {
  constructor(
    private readonly categoryFinder: CategoryFinder,
    private readonly categoryRepository: CategoryRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const category = await this.categoryFinder.findOneById(id);
    return this.categoryRepository.update(category.delete());
  }
}
