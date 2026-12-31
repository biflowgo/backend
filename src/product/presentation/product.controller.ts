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
import { CreateProductUseCase } from '../application/create-product.use-case';
import { DeleteProductUseCase } from '../application/delete-product.use-case';
import { GetProductUseCase } from '../application/get-product.use-case';
import { GetProductsUseCase } from '../application/get-products.use-case';
import { UpdateProductUseCase } from '../application/update-product.use-case';
import { CreateProductDto } from './dto/request/create-product.dto';
import { UpdateProductDto } from './dto/request/update-product.dto';
import { ProductResource } from './dto/response/product.resource';
import { ProductResponseMapper } from './mapper/product-response.mapper';

@Controller('product')
export class ProductController {
  constructor(
    private readonly createProductUseCase: CreateProductUseCase,
    private readonly updateProductUseCase: UpdateProductUseCase,
    private readonly deleteProductUseCase: DeleteProductUseCase,
    private readonly getProductUseCase: GetProductUseCase,
    private readonly getProductsUseCase: GetProductsUseCase,
  ) {}

  @Get()
  async findAll(): Promise<ProductResource[]> {
    const products = await this.getProductsUseCase.execute();
    return products.map((product) => ProductResponseMapper.toResource(product));
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<ProductResource> {
    return ProductResponseMapper.toResource(
      await this.getProductUseCase.execute(id),
    );
  }

  @Post()
  async create(@Body() createProductDto: CreateProductDto): Promise<void> {
    return this.createProductUseCase.execute(createProductDto);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ): Promise<void> {
    return this.updateProductUseCase.execute(id, updateProductDto);
  }

  @Delete(':id')
  @HttpCode(204)
  async delete(@Param('id') id: string): Promise<void> {
    return this.deleteProductUseCase.execute(id);
  }
}
