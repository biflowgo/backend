import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  Max,
  Min,
  ValidateIf,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  businessId: string;

  @IsString()
  @IsNotEmpty()
  @IsOptional()
  categoryId?: string | null;

  @IsString()
  @Matches(/\S/, { message: 'name should not be empty' })
  name: string;

  @IsString()
  @IsOptional()
  description?: string | null;

  // Upper limits match the numeric(12,2) and int columns.
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(9999999999.99)
  price: number;

  @ValidateIf((_, value) => value !== undefined)
  @IsInt()
  @Min(0)
  @Max(2147483647)
  stock?: number;

  @IsString()
  @IsOptional()
  image?: string | null;
}
