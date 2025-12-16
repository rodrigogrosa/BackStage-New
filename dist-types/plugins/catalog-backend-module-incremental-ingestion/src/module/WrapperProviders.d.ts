import { LoggerService, RootConfigService, SchedulerService } from '@backstage/backend-plugin-api';
import { EntityProvider } from '@backstage/plugin-catalog-node';
import express from 'express';
import { Knex } from 'knex';
import { applyDatabaseMigrations } from '../database/migrations';
import { IncrementalEntityProvider, IncrementalEntityProviderOptions } from '../types';
import { EventsService } from '@backstage/plugin-events-node';
/**
 * Helps in the creation of the catalog entity providers that wrap the
 * incremental ones.
 */
export declare class WrapperProviders {
    private readonly options;
    private migrate;
    private numberOfProvidersToConnect;
    private readonly readySignal;
    constructor(options: {
        config: RootConfigService;
        logger: LoggerService;
        client: Knex;
        scheduler: SchedulerService;
        applyDatabaseMigrations?: typeof applyDatabaseMigrations;
        events: EventsService;
    });
    wrap(provider: IncrementalEntityProvider<unknown, unknown>, options: IncrementalEntityProviderOptions): EntityProvider;
    adminRouter(): express.Router;
    private startProvider;
}
