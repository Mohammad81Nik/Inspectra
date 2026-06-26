import z from "zod";

export const envSchema = z.object({
  VITE_FRONTEND_PORT: z.coerce.number().int().default(3001),
  VITE_SERVER_API_URL: z.string(),
  VITE_CLIENT_API_URL: z.string(),
});

export type EnvDto = z.infer<typeof envSchema>;
