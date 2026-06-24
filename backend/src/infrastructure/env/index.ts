import { envSchema } from './dto';

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  throw new Error('Erro parsing the environment: ' + parsed.error.flatten());
}

const env = parsed.data;

export default env;
