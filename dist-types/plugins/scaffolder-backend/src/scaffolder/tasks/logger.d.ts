import { LoggerService, RootLoggerService } from '@backstage/backend-plugin-api';
import { JsonObject } from '@backstage/types';
import { Format, TransformableInfo } from 'logform';
import Transport, { TransportStreamOptions } from 'winston-transport';
import { TaskContext } from '@backstage/plugin-scaffolder-node';
interface WinstonLoggerOptions {
    meta?: JsonObject;
    level: string;
    format: Format;
    transports: Transport[];
}
export declare class BackstageLoggerTransport extends Transport {
    private readonly backstageLogger;
    private readonly taskContext;
    private readonly stepId;
    constructor(backstageLogger: LoggerService, taskContext: TaskContext, stepId: string, opts?: TransportStreamOptions);
    log(info: TransformableInfo, callback: VoidFunction): void;
}
export declare class WinstonLogger implements RootLoggerService {
    #private;
    /**
     * Creates a {@link WinstonLogger} instance.
     */
    static create(options: WinstonLoggerOptions): WinstonLogger;
    /**
     * Creates a winston log formatter for redacting secrets.
     */
    static redacter(): {
        format: Format;
        add: (redactions: Iterable<string>) => void;
    };
    /**
     * Creates a pretty printed winston log formatter.
     */
    static colorFormat(): Format;
    private constructor();
    error(message: string, meta?: JsonObject): void;
    warn(message: string, meta?: JsonObject): void;
    info(message: string, meta?: JsonObject): void;
    debug(message: string, meta?: JsonObject): void;
    child(meta: JsonObject): LoggerService;
    addRedactions(redactions: Iterable<string>): void;
}
export {};
