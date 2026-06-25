import { queryOptions } from "@tanstack/react-query";
import { logServices } from "../services";
import type { SearchParamsDto } from "../schemas";

export const logQueries = {
  findAll: (searchParams?: SearchParamsDto) =>
    queryOptions({
      queryKey: ["logs", "list", searchParams],
      queryFn: () => logServices.findAll(searchParams),
    }),
};
