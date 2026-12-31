import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CategoryModule } from './category/category.module';
import { ProductModule } from './product/product.module';
import { BusinessModule } from './business/business.module';
import { IdModule } from './core/id/id.module';
import { EntityNotFoundFilter } from './core/filters/entity-not-found.filter';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmOptions } from './database/typeorm.options';
@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      ...typeOrmOptions(),
      autoLoadEntities: true, // Automatically load entities from the project
    }),
    CategoryModule,
    ProductModule, 
    BusinessModule, 
    IdModule],
  controllers: [AppController],
  providers: [
    AppService,
    { provide: APP_FILTER, useClass: EntityNotFoundFilter },
  ],
})
export class AppModule { }
