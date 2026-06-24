import z from "zod";

export const envSchema = z.object({
  FRONTEND_PORT: z.coerce.number().int().default(3001),
  API_URL: z.string(),
});

export type EnvDto = z.infer<typeof envSchema>;


