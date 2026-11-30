import {
  Controller,
  Get,
  ServiceUnavailableException,
} from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { Product } from './products/product.entity';

@Controller()
export class AppController {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  @Get()
  index() {
    return {
      name: 'Backend PPB',
      framework: 'NestJS',
      api: '/api/product',
    };
  }

  @Get('up')
  async health() {
    try {
      const productRepository = this.dataSource.getRepository(Product);
      await productRepository.find({
        select: { id: true },
        take: 1,
      });

      return { status: 'ok' };
    } catch {
      throw new ServiceUnavailableException('Database unavailable');
    }
  }
}
