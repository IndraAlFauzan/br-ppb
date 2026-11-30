import { Transform } from 'class-transformer';
import {
  IsInt,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
  ValidateIf,
} from 'class-validator';
import {
  convertDigitStringToNumber,
  trimString,
} from '../../common/product-transform';

export class UpdateProductDto {
  @ValidateIf((_product, value) => value !== undefined)
  @Transform(({ value }) => trimString(value))
  @IsString()
  @MinLength(4)
  @MaxLength(255)
  name?: string;

  @ValidateIf((_product, value) => value !== undefined)
  @Transform(({ value }) => convertDigitStringToNumber(value))
  @IsInt()
  @Min(1000000)
  @Max(2147483647)
  price?: number;
}
