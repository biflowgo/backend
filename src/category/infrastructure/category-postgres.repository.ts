import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { RecordStatus } from 'src/shared/domain/record-status.enum';
import { CategoryEntity } from '../domain/category.entity';
import { CategoryRepository } from '../domain/category.repository';
import { CategoryMapper } from './mapper/category.mapper';
import { CategoryOrmEntity } from './typeorm/category.orm-entity';

export class CategoryPostgresRepository implements CategoryRepository {
  constructor(
    @InjectRepository(CategoryOrmEntity)
    private readonly categoryOrm: Repository<CategoryOrmEntity>,
  ) {}

  async findById(id: string): Promise<CategoryEntity | null> {
    const category = await this.categoryOrm.findOneBy({
      id,
      status: Not(RecordStatus.DELETED),
    });
    return category ? CategoryMapper.toDomain(category) : null;
  }

  async findAll(): Promise<CategoryEntity[]> {
    const categories = await this.categoryOrm.findBy({
      status: Not(RecordStatus.DELETED),
    });
    return categories.map((category) => CategoryMapper.toDomain(category));
  }

  async save(category: CategoryEntity): Promise<void> {
    await this.categoryOrm.save(CategoryMapper.toOrm(category));
  }

  async update(category: CategoryEntity): Promise<void> {
    await this.categoryOrm.update(
      { id: category.props.id },
      CategoryMapper.toOrm(category),
    );
  }
}
