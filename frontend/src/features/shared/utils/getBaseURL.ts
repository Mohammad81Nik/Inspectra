import env from "./env";
import { isSSR } from "./isSSR";

export function getBaseURL() {
  if (isSSR()) {
    return env.VITE_SERVER_API_URL;
  } else {
    return env.VITE_CLIENT_API_URL;
  }
}
