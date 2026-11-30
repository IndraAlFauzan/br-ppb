import {
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { serializeId } from "../common/serialize-id";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";
import { Product } from "./product.entity";

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  private serializeProduct(product: Product) {
    return {
      ...product,
      id: serializeId(product.id),
    };
  }

  async findAll() {
    const products = await this.productRepository.find({
      order: { id: "ASC" },
    });

    return products.map((product) => this.serializeProduct(product));
  }

  async findOne(id: string | number) {
    const product = await this.productRepository.findOneBy({
      id: String(id),
    });

    if (!product) {
      throw new NotFoundException("Produk tidak ditemukan");
    }

    return this.serializeProduct(product);
  }

  async create(productData: CreateProductDto) {
    const now = new Date();
    const newProduct = this.productRepository.create({
      ...productData,
      created_at: now,
      updated_at: now,
    });
    const savedProduct = await this.productRepository.save(newProduct);

    return this.findOne(savedProduct.id);
  }

  async update(id: string, productData: UpdateProductDto) {
    const nameIsMissing = productData.name === undefined;
    const priceIsMissing = productData.price === undefined;

    if (nameIsMissing && priceIsMissing) {
      throw new UnprocessableEntityException("Minimal satu field harus diisi");
    }

    await this.findOne(id);
    await this.productRepository.update(
      { id },
      { ...productData, updated_at: new Date() },
    );

    return this.findOne(id);
  }

  async remove(id: string) {
    const result = await this.productRepository.delete({ id });

    if (!result.affected) {
      throw new NotFoundException("Produk tidak ditemukan");
    }
  }
}
