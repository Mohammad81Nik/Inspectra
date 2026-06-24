import z from 'zod';

const envSchema = z.object({
  DATABASE_PASSWORD: z.string(),
  DATABASE_USERNAME: z.string(),
  DATABASE_NAME: z.string(),
  DATABASE_PORT: z.coerce.number().int().positive().default(3306),
  DATABASE_TYPE: z.enum(['mysql']).default('mysql'),
  DATABASE_HOST: z.string().default('localhost'),

  NODE_ENV: z.enum(['development', 'production']),
  BACKEND_PORT: z.coerce.number().int().positive().default(3000),
});

type EnvDto = z.infer<typeof envSchema>;

export { envSchema };
export type { EnvDto };
