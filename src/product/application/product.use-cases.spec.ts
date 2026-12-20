import { BusinessFinder } from 'src/business/application/finder/business.finder';
import { InMemoryBusinessRepository } from 'src/business/infrastructure/in-memory-business.repository';
import { CategoryNotFoundException } from 'src/category/application/exceptions/category-not-found.exception';
import { CategoryFinder } from 'src/category/application/finder/category.finder';
import { CategoryEntity } from 'src/category/domain/category.entity';
import { InMemoryCategoryRepository } from 'src/category/infrastructure/in-memory-category.repository';
import { RecordStatus } from 'src/shared/domain/record-status.enum';
import { InMemoryProductRepository } from '../infrastructure/in-memory-product.repository';
import { CreateProductUseCase } from './create-product.use-case';
import { DeleteProductUseCase } from './delete-product.use-case';
import { ProductNotFoundException } from './exceptions/product-not-found.exception';
import { ProductFinder } from './finder/product.finder';
import { UpdateProductUseCase } from './update-product.use-case';

describe('Product use cases', () => {
  let repository: InMemoryProductRepository;
  let finder: ProductFinder;
  let create: CreateProductUseCase;
  let update: UpdateProductUseCase;

  const data = {
    businessId: 'some-uuid-1',
    categoryId: 'own',
    name: 'Café',
    price: 2.5,
  };

  beforeEach(async () => {
    const categories = new InMemoryCategoryRepository();
    await categories.save(
      CategoryEntity.create({
        id: 'own',
        businessId: 'some-uuid-1',
        name: 'Propia',
      }),
    );
    await categories.save(
      CategoryEntity.create({
        id: 'foreign',
        businessId: 'some-uuid-2',
        name: 'Ajena',
      }),
    );

    repository = new InMemoryProductRepository();
    finder = new ProductFinder(repository);
    const categoryFinder = new CategoryFinder(categories);
    create = new CreateProductUseCase(
      new BusinessFinder(new InMemoryBusinessRepository()),
      categoryFinder,
      repository,
      { generate: () => 'p1' },
    );
    update = new UpdateProductUseCase(finder, categoryFinder, repository);
    await create.execute(data);
  });

  it('creates it active and with no stock by default', async () => {
    expect((await finder.findOneById('p1')).props).toMatchObject({
      stock: 0,
      status: RecordStatus.ACTIVE,
      deletedAt: null,
    });
  });

  it('rejects a category from another business', async () => {
    await expect(
      create.execute({ ...data, categoryId: 'foreign' }),
    ).rejects.toThrow(CategoryNotFoundException);
    await expect(
      update.execute('p1', { categoryId: 'foreign' }),
    ).rejects.toThrow(CategoryNotFoundException);
  });

  it('updates only the given fields and can clear the category', async () => {
    await update.execute('p1', { stock: 5, price: undefined });
    expect((await finder.findOneById('p1')).props).toMatchObject({
      stock: 5,
      price: 2.5,
      categoryId: 'own',
    });

    await update.execute('p1', { categoryId: null });
    expect((await finder.findOneById('p1')).props.categoryId).toBeNull();
  });

  it('soft deletes it and hides it afterwards', async () => {
    const spy = jest.spyOn(repository, 'update');
    const useCase = new DeleteProductUseCase(finder, repository);
    await useCase.execute('p1');

    const saved = spy.mock.calls[0][0].props;
    expect(saved.status).toBe(RecordStatus.DELETED);
    expect(saved.deletedAt).toBeInstanceOf(Date);
    expect(await repository.findAll()).toEqual([]);
    await expect(useCase.execute('p1')).rejects.toThrow(
      ProductNotFoundException,
    );
  });
});
