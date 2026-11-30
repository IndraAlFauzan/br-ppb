import {
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';

@Injectable()
export class PositiveIdPipe implements PipeTransform<string, string> {
  transform(value: string): string {
    const isPositiveInteger = /^[1-9]\d{0,19}$/.test(value);
    const isWithinBigIntRange =
      isPositiveInteger && BigInt(value) <= 18446744073709551615n;

    if (!isWithinBigIntRange) {
      throw new BadRequestException(
        'ID harus berupa bilangan bulat positif yang valid',
      );
    }

    return value;
  }
}
