import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
  Put,
} from '@nestjs/common';
import { createApiResponse } from '../common/api-response';
import { PositiveIdPipe } from '../common/positive-id.pipe';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductsService } from './products.service';

@Controller(['api/product', 'product'])
export class ProductsController {
  constructor(
    private readonly productsService: ProductsService,
  ) {}

  @Get()
  async index() {
    const products = await this.productsService.findAll();

    return createApiResponse(
      'Daftar produk berhasil diambil.',
      products,
      HttpStatus.OK,
    );
  }

  @Get(':id')
  async show(@Param('id', PositiveIdPipe) id: string) {
    const product = await this.productsService.findOne(id);

    return createApiResponse(
      'Detail produk berhasil diambil.',
      product,
      HttpStatus.OK,
    );
  }

  @Post()
  async store(@Body() productData: CreateProductDto) {
    const product = await this.productsService.create(productData);

    return createApiResponse(
      'Produk berhasil ditambahkan.',
      product,
      HttpStatus.CREATED,
    );
  }

  @Put(':id')
  async replace(
    @Param('id', PositiveIdPipe) id: string,
    @Body() productData: CreateProductDto,
  ) {
    const product = await this.productsService.update(id, productData);

    return createApiResponse(
      'Produk berhasil diperbarui.',
      product,
      HttpStatus.OK,
    );
  }

  @Patch(':id')
  async update(
    @Param('id', PositiveIdPipe) id: string,
    @Body() productData: UpdateProductDto,
  ) {
    const product = await this.productsService.update(id, productData);

    return createApiResponse(
      'Produk berhasil diperbarui.',
      product,
      HttpStatus.OK,
    );
  }

  @Delete(':id')
  async destroy(@Param('id', PositiveIdPipe) id: string) {
    await this.productsService.remove(id);

    return createApiResponse(
      'Produk berhasil dihapus.',
      null,
      HttpStatus.OK,
    );
  }
}
