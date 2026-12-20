import { BusinessFinder } from 'src/business/application/finder/business.finder';
import { CategoryFinder } from 'src/category/application/finder/category.finder';
import { IdGenerator } from 'src/core/id/id.generator';
import { ProductEntity, CreateProductProps } from '../domain/product.entity';
import { ProductRepository } from '../domain/product.repository';

export class CreateProductUseCase {
  constructor(
    private readonly businessFinder: BusinessFinder,
    private readonly categoryFinder: CategoryFinder,
    private readonly productRepository: ProductRepository,
    private readonly idGenerator: IdGenerator,
  ) {}

  async execute(data: Omit<CreateProductProps, 'id'>): Promise<void> {
    await this.businessFinder.findOneById(data.businessId);

    if (data.categoryId != null) {
      await this.categoryFinder.findOneInBusiness(
        data.categoryId,
        data.businessId,
      );
    }

    const product = ProductEntity.create({
      ...data,
      id: this.idGenerator.generate(),
    });

    return this.productRepository.save(product);
  }
}
