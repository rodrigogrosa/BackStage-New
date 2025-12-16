import { RootConfigService } from '@backstage/backend-plugin-api';
import { SubscriptionTask } from './types';
export declare function readSubscriptionTasksFromConfig(rootConfig: RootConfigService): SubscriptionTask[];
