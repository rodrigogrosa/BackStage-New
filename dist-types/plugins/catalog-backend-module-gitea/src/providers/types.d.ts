import { SchedulerServiceTaskScheduleDefinition } from '@backstage/backend-plugin-api';
export type GiteaProjectInfo = {
    id: string;
    name: string;
    parent?: string;
    state?: string;
    branch?: string;
};
export type GiteaProjectQueryResult = Record<string, GiteaProjectInfo>;
export type GiteaProviderConfig = {
    host: string;
    id: string;
    branch?: string;
    catalogPath?: string;
    organization?: string;
    schedule?: SchedulerServiceTaskScheduleDefinition;
};
