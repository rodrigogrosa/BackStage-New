import { SchedulerServiceTaskScheduleDefinition } from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
export declare const DEFAULT_GITHUB_ENTITY_PROVIDER_CONFIG_SCHEDULE: {
    frequency: {
        hours: number;
    };
    timeout: {
        hours: number;
    };
};
export type GithubEntityProviderConfig = {
    id: string;
    catalogPath: string;
    organization?: string;
    app?: number;
    host: string;
    filters: {
        repository?: RegExp;
        branch?: string;
        topic?: GithubTopicFilters;
        allowForks: boolean;
        visibility?: string[];
        allowArchived: boolean;
    };
    validateLocationsExist: boolean;
    schedule?: SchedulerServiceTaskScheduleDefinition;
    pageSizes?: {
        repositories?: number;
    };
};
export type GithubTopicFilters = {
    exclude?: string[];
    include?: string[];
};
export declare function readProviderConfigs(config: Config): GithubEntityProviderConfig[];
