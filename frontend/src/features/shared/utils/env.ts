import { envSchema } from "../schemas/env.schema";

function getEnvVars() {
  let port;
  let serverUrl;
  let clientUrl;
  if (typeof window === "undefined") {
    port = process.env.VITE_FRONTEND_PORT;
    serverUrl = process.env.VITE_SERVER_API_URL;
    clientUrl = process.env.VITE_CLIENT_API_URL;
  } else {
    port = import.meta.env.VITE_FRONTEND_PORT;
    serverUrl = import.meta.env.VITE_SERVER_API_URL;
    clientUrl = import.meta.env.VITE_CLIENT_API_URL;
  }

  return {
    VITE_SERVER_API_URL: serverUrl,
    VITE_CLIENT_API_URL: clientUrl,
    VITE_FRONTEND_PORT: port,
  };
}

const parsed = envSchema.safeParse(getEnvVars());

if (!parsed.success) {
  throw new Error("Error in the environments: " + parsed.error.message);
}

const env = parsed.data;

export default env;
