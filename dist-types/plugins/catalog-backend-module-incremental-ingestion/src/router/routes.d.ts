import express from 'express';
import { IncrementalIngestionDatabaseManager } from '../database/IncrementalIngestionDatabaseManager';
import { LoggerService } from '@backstage/backend-plugin-api';
export declare class IncrementalProviderRouter {
    private manager;
    private logger;
    constructor(manager: IncrementalIngestionDatabaseManager, logger: LoggerService);
    createRouter(): express.Router;
}
