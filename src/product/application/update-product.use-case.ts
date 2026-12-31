import { CategoryFinder } from 'src/category/application/finder/category.finder';
import { UpdateProductProps } from '../domain/product.entity';
import { ProductRepository } from '../domain/product.repository';
import { ProductFinder } from './finder/product.finder';

export class UpdateProductUseCase {
  constructor(
    private readonly productFinder: ProductFinder,
    private readonly categoryFinder: CategoryFinder,
    private readonly productRepository: ProductRepository,
  ) {}

  async execute(id: string, changes: UpdateProductProps): Promise<void> {
    const product = await this.productFinder.findOneById(id);

    if (changes.categoryId != null) {
      await this.categoryFinder.findOneInBusiness(
        changes.categoryId,
        product.props.businessId,
      );
    }

    return this.productRepository.update(product.update(changes));
  }
}
