import z from "zod";
import { LogLevelValues } from "../constants/log.enums";

const searchParamsSchema = z.object({
  level: z.enum(LogLevelValues).optional().nullable(),
});

type SearchParamsDto = z.infer<typeof searchParamsSchema>;

export { searchParamsSchema };
export type { SearchParamsDto };
