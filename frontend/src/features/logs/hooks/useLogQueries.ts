import { useMutation, useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { logQueries } from "../constants/log.queries";
import { useSearch } from "@tanstack/react-router";

export function useFindAll() {
  const search = useSearch({ from: "/logs/" });
  return useQuery(logQueries.findAll(search));
}

export function useFindAllSuspense() {
  const search = useSearch({ from: "/logs/" });
  return useSuspenseQuery(logQueries.findAll(search));
}

export function useClear() {
  return useMutation(logQueries.clear());
}
