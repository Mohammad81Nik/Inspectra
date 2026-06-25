import ListPageComponent from "#/features/logs/components/pages/List";
import { logQueries } from "#/features/logs/constants/log.queries";
import { searchParamsSchema } from "#/features/logs/schemas";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/logs/")({
  component: ListPageComponent,
  validateSearch: searchParamsSchema,
  // ssr: false,
  // beforeLoad: ({ context, search }) => {
  //   context.queryClient.ensureQueryData(logQueries.findAll(search));
  // },
  loader: ({ context, location: { search } }) =>
    context.queryClient.ensureQueryData(logQueries.findAll(search)),
});
