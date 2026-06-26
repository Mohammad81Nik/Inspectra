import { mutationOptions, queryOptions } from "@tanstack/react-query";
import { logServices } from "../services";
import type { SearchParamsDto } from "../schemas";

export const logQueries = {
  findAll: (searchParams?: SearchParamsDto) =>
    queryOptions({
      refetchIntervalInBackground: true, // Keep polling when tab is inactive
      staleTime: 0,
      refetchInterval: 5000,
      queryKey: ["logs", "list", searchParams],
      queryFn: () => logServices.findAll(searchParams),
    }),
  clear: () =>
    mutationOptions({
      mutationKey: ["logs", "clear"],
      mutationFn: logServices.clear,
    }),
};
