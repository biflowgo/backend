import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BusinessFinder } from 'src/business/application/finder/business.finder';
import { BusinessModule } from 'src/business/business.module';
import { CategoryFinder } from 'src/category/application/finder/category.finder';
import { CategoryModule } from 'src/category/category.module';
import { IdGenerator } from 'src/core/id/id.generator';
import { IdModule } from 'src/core/id/id.module';
import { CreateProductUseCase } from './application/create-product.use-case';
import { DeleteProductUseCase } from './application/delete-product.use-case';
import { ProductFinder } from './application/finder/product.finder';
import { GetProductUseCase } from './application/get-product.use-case';
import { GetProductsUseCase } from './application/get-products.use-case';
import { UpdateProductUseCase } from './application/update-product.use-case';
import { ProductRepository } from './domain/product.repository';
import { ProductPostgresRepository } from './infrastructure/product-postgres.repository';
import { ProductOrmEntity } from './infrastructure/typeorm/product.orm-entity';
import { ProductController } from './presentation/product.controller';

@Module({
  imports: [
    IdModule,
    BusinessModule,
    CategoryModule,
    TypeOrmModule.forFeature([ProductOrmEntity]),
  ],
  controllers: [ProductController],
  providers: [
    { provide: ProductRepository, useClass: ProductPostgresRepository },
    {
      provide: ProductFinder,
      useFactory: (productRepository: ProductRepository) =>
        new ProductFinder(productRepository),
      inject: [ProductRepository],
    },
    {
      provide: GetProductUseCase,
      useFactory: (productFinder: ProductFinder) =>
        new GetProductUseCase(productFinder),
      inject: [ProductFinder],
    },
    {
      provide: GetProductsUseCase,
      useFactory: (productRepository: ProductRepository) =>
        new GetProductsUseCase(productRepository),
      inject: [ProductRepository],
    },
    {
      provide: CreateProductUseCase,
      useFactory: (
        businessFinder: BusinessFinder,
        categoryFinder: CategoryFinder,
        productRepository: ProductRepository,
        idGenerator: IdGenerator,
      ) =>
        new CreateProductUseCase(
          businessFinder,
          categoryFinder,
          productRepository,
          idGenerator,
        ),
      inject: [BusinessFinder, CategoryFinder, ProductRepository, IdGenerator],
    },
    {
      provide: UpdateProductUseCase,
      useFactory: (
        productFinder: ProductFinder,
        categoryFinder: CategoryFinder,
        productRepository: ProductRepository,
      ) =>
        new UpdateProductUseCase(
          productFinder,
          categoryFinder,
          productRepository,
        ),
      inject: [ProductFinder, CategoryFinder, ProductRepository],
    },
    {
      provide: DeleteProductUseCase,
      useFactory: (
        productFinder: ProductFinder,
        productRepository: ProductRepository,
      ) => new DeleteProductUseCase(productFinder, productRepository),
      inject: [ProductFinder, ProductRepository],
    },
  ],
})
export class ProductModule {}
