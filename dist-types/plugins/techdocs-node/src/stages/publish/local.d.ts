import { DiscoveryService, LoggerService } from '@backstage/backend-plugin-api';
import { Entity, CompoundEntityRef } from '@backstage/catalog-model';
import { Config } from '@backstage/config';
import express from 'express';
import { PublisherBase, PublishRequest, PublishResponse, ReadinessResponse, TechDocsMetadata } from './types';
/**
 * Local publisher which uses the local filesystem to store the generated static files. It uses by default a
 * directory called "static" at the root of techdocs-backend plugin unless a directory has been configured by
 * "techdocs.publisher.local.publishDirectory".
 */
export declare class LocalPublish implements PublisherBase {
    private readonly legacyPathCasing;
    private readonly logger;
    private readonly discovery;
    private readonly staticDocsDir;
    constructor(options: {
        logger: LoggerService;
        discovery: DiscoveryService;
        legacyPathCasing: boolean;
        staticDocsDir: string;
    });
    static fromConfig(config: Config, logger: LoggerService, discovery: DiscoveryService): PublisherBase;
    getReadiness(): Promise<ReadinessResponse>;
    publish({ entity, directory, }: PublishRequest): Promise<PublishResponse>;
    fetchTechDocsMetadata(entityName: CompoundEntityRef): Promise<TechDocsMetadata>;
    docsRouter(): express.Handler;
    hasDocsBeenGenerated(entity: Entity): Promise<boolean>;
    /**
     * This code will never run in practice. It is merely here to illustrate how
     * to implement this method for other storage providers.
     */
    migrateDocsCase({ removeOriginal, concurrency, }: {
        removeOriginal?: boolean | undefined;
        concurrency?: number | undefined;
    }): Promise<void>;
    /**
     * Utility wrapper around path.join(), used to control legacy case logic.
     */
    protected staticEntityPathJoin(...allParts: string[]): string;
}
