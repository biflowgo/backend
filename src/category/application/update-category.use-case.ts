import { UpdateCategoryProps } from '../domain/category.entity';
import { CategoryRepository } from '../domain/category.repository';
import { CategoryFinder } from './finder/category.finder';

export class UpdateCategoryUseCase {
  constructor(
    private readonly categoryFinder: CategoryFinder,
    private readonly categoryRepository: CategoryRepository,
  ) {}

  async execute(id: string, changes: UpdateCategoryProps): Promise<void> {
    const category = await this.categoryFinder.findOneById(id);
    return this.categoryRepository.update(category.update(changes));
  }
}
