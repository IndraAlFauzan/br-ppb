import { Transform } from "class-transformer";
import {
  IsDefined,
  IsInt,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from "class-validator";
import {
  convertDigitStringToNumber,
  trimString,
} from "../../common/product-transform";

export class CreateProductDto {
  @Transform(({ value }) => trimString(value))
  @IsDefined()
  @IsString()
  @MinLength(4)
  @MaxLength(255)
  name!: string;

  @Transform(({ value }) => convertDigitStringToNumber(value))
  @IsDefined()
  @IsInt()
  @Min(1000000)
  @Max(2147483647)
  price!: number;
}
