import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { RecordStatus } from 'src/shared/domain/record-status.enum';
import { ProductEntity } from '../domain/product.entity';
import { ProductRepository } from '../domain/product.repository';
import { ProductMapper } from './mapper/product.mapper';
import { ProductOrmEntity } from './typeorm/product.orm-entity';

export class ProductPostgresRepository implements ProductRepository {
  constructor(
    @InjectRepository(ProductOrmEntity)
    private readonly productOrm: Repository<ProductOrmEntity>,
  ) {}

  async findById(id: string): Promise<ProductEntity | null> {
    const product = await this.productOrm.findOneBy({
      id,
      status: Not(RecordStatus.DELETED),
    });
    return product ? ProductMapper.toDomain(product) : null;
  }

  async findAll(): Promise<ProductEntity[]> {
    const products = await this.productOrm.findBy({
      status: Not(RecordStatus.DELETED),
    });
    return products.map((product) => ProductMapper.toDomain(product));
  }

  async save(product: ProductEntity): Promise<void> {
    await this.productOrm.save(ProductMapper.toOrm(product));
  }

  async update(product: ProductEntity): Promise<void> {
    await this.productOrm.update(
      { id: product.props.id },
      ProductMapper.toOrm(product),
    );
  }
}
