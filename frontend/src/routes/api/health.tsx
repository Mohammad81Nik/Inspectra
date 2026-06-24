import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/health")({
  server: {
    handlers: {
      GET: () => {
        return new Response(
          JSON.stringify({
            status: "ok",
            description: "up and running",
          }),
          {
            headers: {
              "content-type": "application/json",
            },
          },
        );
      },
    },
  },
});
