import { BusinessNotFoundException } from 'src/business/application/exceptions/business-not-found.exception';
import { BusinessFinder } from 'src/business/application/finder/business.finder';
import { InMemoryBusinessRepository } from 'src/business/infrastructure/in-memory-business.repository';
import { RecordStatus } from 'src/shared/domain/record-status.enum';
import { InMemoryCategoryRepository } from '../infrastructure/in-memory-category.repository';
import { CreateCategoryUseCase } from './create-category.use-case';
import { DeleteCategoryUseCase } from './delete-category.use-case';
import { CategoryNotFoundException } from './exceptions/category-not-found.exception';
import { CategoryFinder } from './finder/category.finder';
import { UpdateCategoryUseCase } from './update-category.use-case';

describe('Category use cases', () => {
  let repository: InMemoryCategoryRepository;
  let finder: CategoryFinder;
  let create: CreateCategoryUseCase;

  beforeEach(async () => {
    repository = new InMemoryCategoryRepository();
    finder = new CategoryFinder(repository);
    create = new CreateCategoryUseCase(
      new BusinessFinder(new InMemoryBusinessRepository()),
      repository,
      { generate: () => 'c1' },
    );
    await create.execute({
      businessId: 'some-uuid-1',
      name: 'Bebidas',
      description: 'Frías',
    });
  });

  it('creates it active', async () => {
    expect((await finder.findOneById('c1')).props).toMatchObject({
      status: RecordStatus.ACTIVE,
      deletedAt: null,
    });
  });

  it('rejects an unknown business', async () => {
    await expect(
      create.execute({ businessId: 'nope', name: 'Bebidas' }),
    ).rejects.toThrow(BusinessNotFoundException);
  });

  it('updates only the given fields', async () => {
    await new UpdateCategoryUseCase(finder, repository).execute('c1', {
      name: undefined,
      status: RecordStatus.INACTIVE,
    });

    expect((await finder.findOneById('c1')).props).toMatchObject({
      name: 'Bebidas',
      description: 'Frías',
      status: RecordStatus.INACTIVE,
    });
  });

  it('soft deletes it and hides it afterwards', async () => {
    const update = jest.spyOn(repository, 'update');
    const useCase = new DeleteCategoryUseCase(finder, repository);
    await useCase.execute('c1');

    const saved = update.mock.calls[0][0].props;
    expect(saved.status).toBe(RecordStatus.DELETED);
    expect(saved.deletedAt).toBeInstanceOf(Date);
    expect(await repository.findAll()).toEqual([]);
    await expect(useCase.execute('c1')).rejects.toThrow(
      CategoryNotFoundException,
    );
  });
});
