import {
  EditableStatus,
  RecordStatus,
} from 'src/shared/domain/record-status.enum';
import { omitUndefined } from 'src/shared/utils/omit-undefined';

export interface CategoryProps {
  id: string;
  businessId: string;
  name: string;
  description?: string | null;
  status: RecordStatus;
  deletedAt: Date | null;
}

export type CreateCategoryProps = Omit<CategoryProps, 'status' | 'deletedAt'>;

export type UpdateCategoryProps = Partial<
  Omit<CategoryProps, 'id' | 'businessId' | 'status' | 'deletedAt'>
> & { status?: EditableStatus };

export class CategoryEntity {
  constructor(public readonly props: CategoryProps) {}

  static create(props: CreateCategoryProps): CategoryEntity {
    return CategoryEntity.validated({
      ...props,
      status: RecordStatus.ACTIVE,
      deletedAt: null,
    });
  }

  update(changes: UpdateCategoryProps): CategoryEntity {
    return CategoryEntity.validated({
      ...this.props,
      ...omitUndefined(changes),
    });
  }

  delete(): CategoryEntity {
    return new CategoryEntity({
      ...this.props,
      status: RecordStatus.DELETED,
      deletedAt: new Date(),
    });
  }

  private static validated(props: CategoryProps): CategoryEntity {
    if (!props.name.trim()) {
      throw new Error('Name is required');
    }

    return new CategoryEntity(props);
  }
}
