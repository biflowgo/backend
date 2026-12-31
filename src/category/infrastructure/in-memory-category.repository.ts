import { RecordStatus } from 'src/shared/domain/record-status.enum';
import { CategoryEntity } from '../domain/category.entity';
import { CategoryRepository } from '../domain/category.repository';

export class InMemoryCategoryRepository implements CategoryRepository {
  private readonly categories: Record<string, CategoryEntity> = {};

  async findById(id: string): Promise<CategoryEntity | null> {
    return (
      (await this.findAll()).find((category) => category.props.id === id) ??
      null
    );
  }

  findAll(): Promise<CategoryEntity[]> {
    return Promise.resolve(
      Object.values(this.categories).filter(
        (category) => category.props.status !== RecordStatus.DELETED,
      ),
    );
  }

  save(category: CategoryEntity): Promise<void> {
    this.categories[category.props.id] = category;
    return Promise.resolve();
  }

  update(category: CategoryEntity): Promise<void> {
    return this.save(category);
  }
}
