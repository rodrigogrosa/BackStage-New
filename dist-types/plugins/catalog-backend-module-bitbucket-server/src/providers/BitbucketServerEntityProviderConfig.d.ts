import { SchedulerServiceTaskScheduleDefinition } from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
export type BitbucketServerEntityProviderConfig = {
    id: string;
    host: string;
    catalogPath: string;
    filters?: {
        projectKey?: RegExp;
        repoSlug?: RegExp;
        skipArchivedRepos?: boolean;
    };
    validateLocationsExist: boolean;
    schedule?: SchedulerServiceTaskScheduleDefinition;
};
export declare function readProviderConfigs(config: Config): BitbucketServerEntityProviderConfig[];
