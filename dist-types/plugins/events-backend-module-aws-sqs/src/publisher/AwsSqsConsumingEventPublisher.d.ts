import { LoggerService } from '@backstage/backend-plugin-api';
import { SchedulerService } from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
import { EventsService } from '@backstage/plugin-events-node';
/**
 * Publishes events received from an AWS SQS queue.
 * The message payload will be used as event payload and passed to registered subscribers.
 *
 * @public
 */
export declare class AwsSqsConsumingEventPublisher {
    private readonly topic;
    private readonly receiveParams;
    private readonly sqs;
    private readonly queueUrl;
    private readonly taskTimeoutSeconds;
    private readonly waitTimeAfterEmptyReceiveMs;
    static fromConfig(env: {
        config: Config;
        events: EventsService;
        logger: LoggerService;
        scheduler: SchedulerService;
    }): AwsSqsConsumingEventPublisher[];
    private readonly logger;
    private readonly events;
    private readonly scheduler;
    private constructor();
    start(): Promise<void>;
    private deleteMessages;
    private consumeMessages;
    private sleep;
}
