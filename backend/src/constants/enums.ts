export const LogLevel = {
  ERROR: 'error',
  INFO: 'info',
  WARN: 'warn',
  DEBUG: 'debug',
} as const;

export const LogLevelValues = Object.values(LogLevel);

export type LogLevelDto = (typeof LogLevel)[keyof typeof LogLevel];

// ------------------------- Injectables -------------------------

export const Injectables = {
  DATA_SOURCE: 'DATA_SOURCE',
  LOG_REPOSITORY: 'LOG_REPOSITORY',
  SNAPSHOT_REPOSITORY: "SNAPSHOT_REPOSITORY"
} as const;

export const InjectableValues = Object.values(Injectables);

export type InjectablesDto = (typeof Injectables)[keyof typeof Injectables];
