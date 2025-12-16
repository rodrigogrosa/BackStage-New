import { Entity } from '@backstage/catalog-model';
import { Hash } from 'crypto';
import { Knex } from 'knex';
import { ProcessingDatabase, RefreshStateItem } from '../database/types';
import { CatalogProcessingOrchestrator, EntityProcessingResult } from './types';
import { Stitcher } from '../stitching/types';
import { Config } from '@backstage/config';
import { EventsService } from '@backstage/plugin-events-node';
import { LoggerService, SchedulerService } from '@backstage/backend-plugin-api';
export type ProgressTracker = ReturnType<typeof progressTracker>;
export declare class DefaultCatalogProcessingEngine {
    private readonly config;
    private readonly scheduler;
    private readonly logger;
    private readonly knex;
    private readonly processingDatabase;
    private readonly orchestrator;
    private readonly stitcher;
    private readonly createHash;
    private readonly pollingIntervalMs;
    private readonly orphanCleanupIntervalMs;
    private readonly onProcessingError?;
    private readonly tracker;
    private readonly events;
    private stopFunc?;
    constructor(options: {
        config: Config;
        scheduler: SchedulerService;
        logger: LoggerService;
        knex: Knex;
        processingDatabase: ProcessingDatabase;
        orchestrator: CatalogProcessingOrchestrator;
        stitcher: Stitcher;
        createHash: () => Hash;
        pollingIntervalMs?: number;
        orphanCleanupIntervalMs?: number;
        onProcessingError?: (event: {
            unprocessedEntity: Entity;
            errors: Error[];
        }) => Promise<void> | void;
        tracker?: ProgressTracker;
        events: EventsService;
    });
    start(): Promise<void>;
    stop(): Promise<void>;
    private startPipeline;
    private startOrphanCleanup;
}
declare function progressTracker(): {
    processStart: (item: RefreshStateItem, logger: LoggerService) => {
        markProcessorsCompleted: (result: EntityProcessingResult) => void;
        markSuccessfulWithNoChanges: () => void;
        markSuccessfulWithErrors: () => void;
        markSuccessfulWithChanges: () => void;
        markFailed: (error: Error) => void;
    };
};
export {};
