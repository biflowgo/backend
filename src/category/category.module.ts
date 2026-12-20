import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BusinessFinder } from 'src/business/application/finder/business.finder';
import { BusinessModule } from 'src/business/business.module';
import { IdGenerator } from 'src/core/id/id.generator';
import { IdModule } from 'src/core/id/id.module';
import { CreateCategoryUseCase } from './application/create-category.use-case';
import { DeleteCategoryUseCase } from './application/delete-category.use-case';
import { CategoryFinder } from './application/finder/category.finder';
import { GetCategoryUseCase } from './application/get-category.use-case';
import { GetCategoriesUseCase } from './application/get-categories.use-case';
import { UpdateCategoryUseCase } from './application/update-category.use-case';
import { CategoryRepository } from './domain/category.repository';
import { CategoryPostgresRepository } from './infrastructure/category-postgres.repository';
import { CategoryOrmEntity } from './infrastructure/typeorm/category.orm-entity';
import { CategoryController } from './presentation/category.controller';

@Module({
  imports: [
    IdModule,
    BusinessModule,
    TypeOrmModule.forFeature([CategoryOrmEntity]),
  ],
  controllers: [CategoryController],
  providers: [
    { provide: CategoryRepository, useClass: CategoryPostgresRepository },
    {
      provide: CategoryFinder,
      useFactory: (categoryRepository: CategoryRepository) =>
        new CategoryFinder(categoryRepository),
      inject: [CategoryRepository],
    },
    {
      provide: GetCategoryUseCase,
      useFactory: (categoryFinder: CategoryFinder) =>
        new GetCategoryUseCase(categoryFinder),
      inject: [CategoryFinder],
    },
    {
      provide: GetCategoriesUseCase,
      useFactory: (categoryRepository: CategoryRepository) =>
        new GetCategoriesUseCase(categoryRepository),
      inject: [CategoryRepository],
    },
    {
      provide: CreateCategoryUseCase,
      useFactory: (
        businessFinder: BusinessFinder,
        categoryRepository: CategoryRepository,
        idGenerator: IdGenerator,
      ) =>
        new CreateCategoryUseCase(
          businessFinder,
          categoryRepository,
          idGenerator,
        ),
      inject: [BusinessFinder, CategoryRepository, IdGenerator],
    },
    {
      provide: UpdateCategoryUseCase,
      useFactory: (
        categoryFinder: CategoryFinder,
        categoryRepository: CategoryRepository,
      ) => new UpdateCategoryUseCase(categoryFinder, categoryRepository),
      inject: [CategoryFinder, CategoryRepository],
    },
    {
      provide: DeleteCategoryUseCase,
      useFactory: (
        categoryFinder: CategoryFinder,
        categoryRepository: CategoryRepository,
      ) => new DeleteCategoryUseCase(categoryFinder, categoryRepository),
      inject: [CategoryFinder, CategoryRepository],
    },
  ],
  exports: [CategoryFinder],
})
export class CategoryModule {}
