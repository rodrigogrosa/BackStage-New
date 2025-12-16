import { LoggerService } from '@backstage/backend-plugin-api';
import { LogEntry, logLevel } from 'kafkajs';
export declare const loggerServiceAdapter: (loggerService: LoggerService) => (_level: logLevel) => (entry: LogEntry) => void;
