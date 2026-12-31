import { IsNotEmpty, IsOptional, IsString, Matches } from 'class-validator';

export class CreateCategoryDto {
  @IsString()
  @IsNotEmpty()
  businessId: string;

  @IsString()
  @Matches(/\S/, { message: 'name should not be empty' })
  name: string;

  @IsString()
  @IsOptional()
  description?: string | null;
}
