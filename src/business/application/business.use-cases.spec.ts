import { RecordStatus } from 'src/shared/domain/record-status.enum';
import { InMemoryBusinessRepository } from '../infrastructure/in-memory-business.repository';
import { CreateBusinessUseCase } from './create-business.use-case';
import { DeleteBusinessUseCase } from './delete-business.use-case';
import { BusinessNotFoundException } from './exceptions/business-not-found.exception';
import { BusinessFinder } from './finder/business.finder';
import { UpdateBusinessUseCase } from './update-business.use-case';

describe('Business use cases', () => {
  let repository: InMemoryBusinessRepository;
  let finder: BusinessFinder;

  beforeEach(async () => {
    repository = new InMemoryBusinessRepository();
    finder = new BusinessFinder(repository);
    await new CreateBusinessUseCase(repository, {
      generate: () => 'b1',
    }).execute({
      name: 'Tienda',
      email: 'tienda@example.com',
      phone: '0991234567',
    });
  });

  it('creates it active', async () => {
    const { businessEntityProps } = await finder.findOneById('b1');
    expect(businessEntityProps).toMatchObject({
      status: RecordStatus.ACTIVE,
      deletedAt: null,
    });
  });

  it('keeps omitted and undefined fields on update', async () => {
    await new UpdateBusinessUseCase(finder, repository).execute('b1', {
      name: 'Nueva',
      phone: undefined,
      status: RecordStatus.INACTIVE,
    });

    const { businessEntityProps } = await finder.findOneById('b1');
    expect(businessEntityProps).toMatchObject({
      name: 'Nueva',
      phone: '0991234567',
      email: 'tienda@example.com',
      status: RecordStatus.INACTIVE,
    });
  });

  it('soft deletes it and hides it afterwards', async () => {
    const update = jest.spyOn(repository, 'update');
    const useCase = new DeleteBusinessUseCase(finder, repository);
    await useCase.execute('b1');

    const saved = update.mock.calls[0][0].businessEntityProps;
    expect(saved.status).toBe(RecordStatus.DELETED);
    expect(saved.deletedAt).toBeInstanceOf(Date);
    expect(saved.name).toBe('Tienda');

    const remaining = await repository.findAll();
    expect(remaining.map((b) => b.businessEntityProps.id)).not.toContain('b1');
    await expect(useCase.execute('b1')).rejects.toThrow(
      BusinessNotFoundException,
    );
  });
});
