import { JsonObject } from '@backstage/types';
import { z } from 'zod';
export declare const taskSettingsV1Schema: z.ZodObject<{
    version: z.ZodLiteral<1>;
    initialDelayDuration: z.ZodEffects<z.ZodOptional<z.ZodString>, string | undefined, string | undefined>;
    recurringAtMostEveryDuration: z.ZodEffects<z.ZodString, string, string>;
    timeoutAfterDuration: z.ZodEffects<z.ZodString, string, string>;
}, "strip", z.ZodTypeAny, {
    version: 1;
    recurringAtMostEveryDuration: string;
    timeoutAfterDuration: string;
    initialDelayDuration?: string | undefined;
}, {
    version: 1;
    recurringAtMostEveryDuration: string;
    timeoutAfterDuration: string;
    initialDelayDuration?: string | undefined;
}>;
/**
 * The properties that control a scheduled task (version 1).
 */
export type TaskSettingsV1 = z.infer<typeof taskSettingsV1Schema>;
export declare const taskSettingsV2Schema: z.ZodObject<{
    version: z.ZodLiteral<2>;
    cadence: z.ZodUnion<[z.ZodUnion<[z.ZodEffects<z.ZodString, string, string>, z.ZodEffects<z.ZodString, string, string>]>, z.ZodEffects<z.ZodString, string, string>]>;
    timeoutAfterDuration: z.ZodEffects<z.ZodString, string, string>;
    initialDelayDuration: z.ZodEffects<z.ZodOptional<z.ZodString>, string | undefined, string | undefined>;
}, "strip", z.ZodTypeAny, {
    version: 2;
    cadence: string;
    timeoutAfterDuration: string;
    initialDelayDuration?: string | undefined;
}, {
    version: 2;
    cadence: string;
    timeoutAfterDuration: string;
    initialDelayDuration?: string | undefined;
}>;
/**
 * The properties that control a scheduled task (version 2).
 */
export type TaskSettingsV2 = z.infer<typeof taskSettingsV2Schema>;
/**
 * The shape of a task definition as returned by the service's REST API.
 */
export interface TaskApiTasksResponse {
    taskId: string;
    pluginId: string;
    scope: 'global' | 'local';
    settings: {
        version: number;
    } & JsonObject;
    taskState: {
        status: 'running';
        startedAt: string;
        timesOutAt?: string;
        lastRunError?: string;
        lastRunEndedAt?: string;
    } | {
        status: 'idle';
        startsAt?: string;
        lastRunError?: string;
        lastRunEndedAt?: string;
    } | null;
    workerState: {
        status: 'initial-wait';
    } | {
        status: 'idle';
    } | {
        status: 'running';
    } | null;
}
