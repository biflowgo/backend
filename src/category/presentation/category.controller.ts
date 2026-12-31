import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateCategoryUseCase } from '../application/create-category.use-case';
import { DeleteCategoryUseCase } from '../application/delete-category.use-case';
import { GetCategoryUseCase } from '../application/get-category.use-case';
import { GetCategoriesUseCase } from '../application/get-categories.use-case';
import { UpdateCategoryUseCase } from '../application/update-category.use-case';
import { CreateCategoryDto } from './dto/request/create-category.dto';
import { UpdateCategoryDto } from './dto/request/update-category.dto';
import { CategoryResource } from './dto/response/category.resource';
import { CategoryResponseMapper } from './mapper/category-response.mapper';

@Controller('category')
export class CategoryController {
  constructor(
    private readonly createCategoryUseCase: CreateCategoryUseCase,
    private readonly updateCategoryUseCase: UpdateCategoryUseCase,
    private readonly deleteCategoryUseCase: DeleteCategoryUseCase,
    private readonly getCategoryUseCase: GetCategoryUseCase,
    private readonly getCategoriesUseCase: GetCategoriesUseCase,
  ) {}

  @Get()
  async findAll(): Promise<CategoryResource[]> {
    const categories = await this.getCategoriesUseCase.execute();
    return categories.map((category) =>
      CategoryResponseMapper.toResource(category),
    );
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<CategoryResource> {
    return CategoryResponseMapper.toResource(
      await this.getCategoryUseCase.execute(id),
    );
  }

  @Post()
  async create(@Body() createCategoryDto: CreateCategoryDto): Promise<void> {
    return this.createCategoryUseCase.execute(createCategoryDto);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateCategoryDto: UpdateCategoryDto,
  ): Promise<void> {
    return this.updateCategoryUseCase.execute(id, updateCategoryDto);
  }

  @Delete(':id')
  @HttpCode(204)
  async delete(@Param('id') id: string): Promise<void> {
    return this.deleteCategoryUseCase.execute(id);
  }
}
