import { Config } from '@backstage/config';
import { Duration } from 'luxon';
export interface AwsSqsEventSourceConfig {
    pollingWaitTime: Duration;
    queueUrl: string;
    region: string;
    timeout: Duration;
    topic: string;
    visibilityTimeout?: Duration;
    waitTimeAfterEmptyReceive: Duration;
    endpoint?: string;
}
export declare function readConfig(config: Config): AwsSqsEventSourceConfig[];
