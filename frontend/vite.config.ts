import { defineConfig } from "vite";
import { devtools } from "@tanstack/devtools-vite";

import { tanstackStart } from "@tanstack/react-start/plugin/vite";

import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import env from "#/features/shared/utils/env";

const config = defineConfig({
  resolve: { tsconfigPaths: true },

  server: {
    watch: {
      usePolling: true,
      interval: 100,
    },
    port: env.VITE_FRONTEND_PORT,
  },
  plugins: [devtools(), tailwindcss(), tanstackStart(), viteReact()],
});

export default config;
