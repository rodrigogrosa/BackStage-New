import { SchedulerServiceTaskScheduleDefinition } from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
export type BitbucketCloudEntityProviderConfig = {
    id: string;
    catalogPath: string;
    workspace: string;
    filters?: {
        projectKey?: RegExp;
        repoSlug?: RegExp;
    };
    schedule?: SchedulerServiceTaskScheduleDefinition;
    pagelen?: number;
};
export declare function readProviderConfigs(config: Config): BitbucketCloudEntityProviderConfig[];
