import { OmitType, PartialType } from '@nestjs/mapped-types';
import { IsIn, ValidateIf } from 'class-validator';
import {
  EDITABLE_STATUSES,
  type EditableStatus,
} from 'src/shared/domain/record-status.enum';
import { CreateProductDto } from './create-product.dto';

// skipNullProperties: false rejects null in required columns instead of failing in the DB.
export class UpdateProductDto extends PartialType(
  OmitType(CreateProductDto, ['businessId'] as const),
  { skipNullProperties: false },
) {
  @ValidateIf((_, value) => value !== undefined)
  @IsIn(EDITABLE_STATUSES)
  status?: EditableStatus;
}
