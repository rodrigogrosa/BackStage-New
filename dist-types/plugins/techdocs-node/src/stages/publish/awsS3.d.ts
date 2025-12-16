import { Entity, CompoundEntityRef } from '@backstage/catalog-model';
import { Config } from '@backstage/config';
import { S3Client, S3ServiceException } from '@aws-sdk/client-s3';
import express from 'express';
import { PublisherBase, PublishRequest, PublishResponse, ReadinessResponse, TechDocsMetadata } from './types';
import { LoggerService } from '@backstage/backend-plugin-api';
export declare class AwsS3Publish implements PublisherBase {
    readonly storageClient: S3Client;
    private readonly bucketName;
    private readonly legacyPathCasing;
    private readonly logger;
    private readonly bucketRootPath;
    private readonly sse?;
    private readonly maxAttempts;
    constructor(options: {
        storageClient: S3Client;
        bucketName: string;
        legacyPathCasing: boolean;
        logger: LoggerService;
        bucketRootPath: string;
        sse?: 'aws:kms' | 'AES256';
        maxAttempts: number;
    });
    static fromConfig(config: Config, logger: LoggerService): Promise<PublisherBase>;
    private static buildStaticCredentials;
    private static buildCredentials;
    /**
     * Custom retry wrapper for S3 operations with detailed error handling.
     */
    retryOperation<TOutput>(operation: () => Promise<TOutput>, operationName: string, maxAttempts?: number, shouldRetry?: (error: S3ServiceException) => boolean): Promise<TOutput>;
    /**
     * Determines if an S3 operation should be retried based on the error details.
     */
    private defaultShouldRetry;
    /**
     * Check if the defined bucket exists. Being able to connect means the configuration is good
     * and the storage client will work.
     */
    getReadiness(): Promise<ReadinessResponse>;
    /**
     * Upload all the files from the generated `directory` to the S3 bucket.
     * Directory structure used in the bucket is - entityNamespace/entityKind/entityName/index.html
     */
    publish({ entity, directory, }: PublishRequest): Promise<PublishResponse>;
    fetchTechDocsMetadata(entityName: CompoundEntityRef): Promise<TechDocsMetadata>;
    /**
     * Express route middleware to serve static files on a route in techdocs-backend.
     */
    docsRouter(): express.Handler;
    /**
     * A helper function which checks if index.html of an Entity's docs site is available. This
     * can be used to verify if there are any pre-generated docs available to serve.
     */
    hasDocsBeenGenerated(entity: Entity): Promise<boolean>;
    migrateDocsCase({ removeOriginal, concurrency, }: {
        removeOriginal?: boolean | undefined;
        concurrency?: number | undefined;
    }): Promise<void>;
    /**
     * Returns a list of all object keys from the configured bucket.
     */
    protected getAllObjectsFromBucket({ prefix }?: {
        prefix: string;
    }): Promise<string[]>;
}
