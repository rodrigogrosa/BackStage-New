import { SchedulerServiceTaskScheduleDefinition } from '@backstage/backend-plugin-api';
import { EntityFilterQuery } from '@backstage/catalog-client';
import { Config } from '@backstage/config';
export declare const defaults: {
    schedule: {
        frequency: {
            minutes: number;
        };
        timeout: {
            minutes: number;
        };
        initialDelay: {
            seconds: number;
        };
    };
    collatorOptions: {
        locationTemplate: string;
        filter: undefined;
        batchSize: number;
    };
};
export declare function readScheduleConfigOptions(configRoot: Config): SchedulerServiceTaskScheduleDefinition;
export declare function readCollatorConfigOptions(configRoot: Config): {
    locationTemplate: string;
    filter: EntityFilterQuery | undefined;
    batchSize: number;
};
