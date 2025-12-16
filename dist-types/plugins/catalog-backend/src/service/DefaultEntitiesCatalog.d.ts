import { Knex } from 'knex';
import { z } from 'zod';
import { Cursor, EntitiesBatchRequest, EntitiesBatchResponse, EntitiesCatalog, EntitiesRequest, EntitiesResponse, EntityAncestryResponse, EntityFacetsRequest, EntityFacetsResponse, QueryEntitiesRequest, QueryEntitiesResponse } from '../catalog/types';
import { Stitcher } from '../stitching/types';
import { LoggerService } from '@backstage/backend-plugin-api';
export declare class DefaultEntitiesCatalog implements EntitiesCatalog {
    private readonly database;
    private readonly logger;
    private readonly stitcher;
    private readonly enableRelationsCompatibility;
    constructor(options: {
        database: Knex;
        logger: LoggerService;
        stitcher: Stitcher;
        enableRelationsCompatibility?: boolean;
    });
    entities(request?: EntitiesRequest): Promise<EntitiesResponse>;
    entitiesBatch(request: EntitiesBatchRequest): Promise<EntitiesBatchResponse>;
    queryEntities(request: QueryEntitiesRequest): Promise<QueryEntitiesResponse>;
    removeEntityByUid(uid: string): Promise<void>;
    entityAncestry(rootRef: string): Promise<EntityAncestryResponse>;
    facets(request: EntityFacetsRequest): Promise<EntityFacetsResponse>;
}
export declare const cursorParser: z.ZodSchema<Cursor>;
