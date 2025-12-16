import { AuthService, LoggerService } from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
import { Notification } from '@backstage/plugin-notifications-common';
import { NotificationProcessor, NotificationSendOptions } from '@backstage/plugin-notifications-node';
import { ChatPostMessageArguments, WebClient } from '@slack/web-api';
import { CatalogService } from '@backstage/plugin-catalog-node';
export declare class SlackNotificationProcessor implements NotificationProcessor {
    private readonly logger;
    private readonly catalog;
    private readonly auth;
    private readonly slack;
    private readonly sendNotifications;
    private readonly messagesSent;
    private readonly messagesFailed;
    private readonly broadcastChannels?;
    private readonly entityLoader;
    private readonly username?;
    static fromConfig(config: Config, options: {
        auth: AuthService;
        logger: LoggerService;
        catalog: CatalogService;
        slack?: WebClient;
        broadcastChannels?: string[];
    }): SlackNotificationProcessor[];
    private constructor();
    getName(): string;
    processOptions(options: NotificationSendOptions): Promise<NotificationSendOptions>;
    postProcess(notification: Notification, options: NotificationSendOptions): Promise<void>;
    private formatPayloadDescriptionForSlack;
    replaceUserRefsWithSlackIds(text?: string): Promise<string | undefined>;
    getSlackNotificationTarget(entityRef: string): Promise<string | undefined>;
    private resolveSlackId;
    private findSlackIdByEmail;
    sendNotification(args: ChatPostMessageArguments): Promise<void>;
}
