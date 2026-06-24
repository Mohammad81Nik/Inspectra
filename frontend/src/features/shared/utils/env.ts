import { envSchema } from "../schemas/env.schema";
import {config} from 'dotenv'

config()

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  throw new Error("Error in the environments: " + parsed.error.message);
}

const env = parsed.data;

export default env;
