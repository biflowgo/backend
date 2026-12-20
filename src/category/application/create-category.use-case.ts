import { BusinessFinder } from 'src/business/application/finder/business.finder';
import { IdGenerator } from 'src/core/id/id.generator';
import { CategoryEntity, CreateCategoryProps } from '../domain/category.entity';
import { CategoryRepository } from '../domain/category.repository';

export class CreateCategoryUseCase {
  constructor(
    private readonly businessFinder: BusinessFinder,
    private readonly categoryRepository: CategoryRepository,
    private readonly idGenerator: IdGenerator,
  ) {}

  async execute(data: Omit<CreateCategoryProps, 'id'>): Promise<void> {
    await this.businessFinder.findOneById(data.businessId);

    const category = CategoryEntity.create({
      ...data,
      id: this.idGenerator.generate(),
    });

    return this.categoryRepository.save(category);
  }
}
