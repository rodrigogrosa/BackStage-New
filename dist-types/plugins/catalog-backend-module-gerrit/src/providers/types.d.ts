import { SchedulerServiceTaskScheduleDefinition } from '@backstage/backend-plugin-api';
export type GerritProjectInfo = {
    id: string;
    name: string;
    parent?: string;
    state?: string;
};
export type GerritProjectQueryResult = Record<string, GerritProjectInfo>;
export type GerritProviderConfig = {
    host: string;
    query: string;
    id: string;
    branch?: string;
    catalogPath?: string;
    schedule?: SchedulerServiceTaskScheduleDefinition;
};
