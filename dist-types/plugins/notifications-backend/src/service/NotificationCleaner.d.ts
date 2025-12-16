import { LoggerService, SchedulerService } from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
import { NotificationsStore } from '../database';
export declare class NotificationCleaner {
    private readonly retention;
    private readonly enabled;
    private readonly scheduler;
    private readonly logger;
    private readonly database;
    constructor(config: Config, scheduler: SchedulerService, logger: LoggerService, database: NotificationsStore);
    initTaskRunner(): Promise<void>;
    private clearNotifications;
}
