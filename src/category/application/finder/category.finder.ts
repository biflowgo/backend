import { CategoryEntity } from '../../domain/category.entity';
import { CategoryRepository } from '../../domain/category.repository';
import { CategoryNotFoundException } from '../exceptions/category-not-found.exception';

export class CategoryFinder {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async findOneById(id: string): Promise<CategoryEntity> {
    const category = await this.categoryRepository.findById(id);

    if (!category) {
      throw new CategoryNotFoundException();
    }

    return category;
  }

  async findOneInBusiness(
    id: string,
    businessId: string,
  ): Promise<CategoryEntity> {
    const category = await this.findOneById(id);

    if (category.props.businessId !== businessId) {
      throw new CategoryNotFoundException();
    }

    return category;
  }
}
