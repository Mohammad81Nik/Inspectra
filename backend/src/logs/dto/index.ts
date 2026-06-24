import { LogLevelValues } from 'src/constants/enums';
import z from 'zod';

const createLogSchema = z.object({
  message: z.string(),
  metadata: z.record(z.string(), z.string()).optional(),
  level: z.enum(LogLevelValues),
});

const findAllQuerySchema = z.object({
  level: z.enum(LogLevelValues).optional(),
});

type CreateLogDto = z.infer<typeof createLogSchema>;

type FindAllQueryDto = z.infer<typeof findAllQuerySchema>;

export { createLogSchema, findAllQuerySchema };

export type { CreateLogDto, FindAllQueryDto };
