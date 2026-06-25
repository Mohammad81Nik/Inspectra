import {
  ArgumentMetadata,
  Injectable,
  PipeTransform,
  UnprocessableEntityException,
} from '@nestjs/common';
import z from 'zod';

@Injectable()
export class ZodValidationPipe implements PipeTransform {
  constructor(private schema: z.ZodType) {}

  transform(value: any, metadata: ArgumentMetadata) {
    const parsed = this.schema.safeParse(value);

    if (!parsed.success) {
      throw new UnprocessableEntityException({
        message: 'Validation Error',
        errors: parsed.error.flatten().fieldErrors,
      });
    }

    return parsed.data;
  }
}
