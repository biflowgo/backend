import {
  EditableStatus,
  RecordStatus,
} from 'src/shared/domain/record-status.enum';
import { omitUndefined } from 'src/shared/utils/omit-undefined';

export interface ProductProps {
  id: string;
  businessId: string;
  categoryId?: string | null;
  name: string;
  description?: string | null;
  price: number;
  stock: number;
  image?: string | null;
  status: RecordStatus;
  deletedAt: Date | null;
}

export type CreateProductProps = Omit<
  ProductProps,
  'stock' | 'status' | 'deletedAt'
> & { stock?: number };

export type UpdateProductProps = Partial<
  Omit<ProductProps, 'id' | 'businessId' | 'status' | 'deletedAt'>
> & { status?: EditableStatus };

export class ProductEntity {
  constructor(public readonly props: ProductProps) {}

  static create(props: CreateProductProps): ProductEntity {
    return ProductEntity.validated({
      ...props,
      stock: props.stock ?? 0,
      status: RecordStatus.ACTIVE,
      deletedAt: null,
    });
  }

  update(changes: UpdateProductProps): ProductEntity {
    return ProductEntity.validated({
      ...this.props,
      ...omitUndefined(changes),
    });
  }

  delete(): ProductEntity {
    return new ProductEntity({
      ...this.props,
      status: RecordStatus.DELETED,
      deletedAt: new Date(),
    });
  }

  private static validated(props: ProductProps): ProductEntity {
    if (!props.name.trim()) {
      throw new Error('Name is required');
    }

    if (props.price < 0) {
      throw new Error('Price cannot be negative');
    }

    if (!Number.isInteger(props.stock) || props.stock < 0) {
      throw new Error('Stock must be a non-negative integer');
    }

    return new ProductEntity(props);
  }
}
