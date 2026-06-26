export const LogLevel = {
  ERROR: "error",
  INFO: "info",
  WARN: "warn",
  DEBUG: "debug",
} as const;

export const LogLevelValues = Object.values(LogLevel);

export type LogLevelDto = (typeof LogLevel)[keyof typeof LogLevel];
