import type { LogLevelDto } from "../constants/log.enums";

export interface ILog {
  id: string;
  message: string;
  metadata: Record<string, any>;
  level: LogLevelDto;
  created_at: Date;
  updated_at: Date;
}
