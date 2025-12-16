import { Request } from 'express';
import { z } from 'zod';
import { Cursor, QueryEntitiesCursorRequest, QueryEntitiesInitialRequest, QueryEntitiesRequest } from '../catalog/types';
import { CatalogProcessor, EntityProvider } from '@backstage/plugin-catalog-node';
import { Entity } from '@backstage/catalog-model';
import { Config } from '@backstage/config';
export declare function requireRequestBody(req: Request): Promise<unknown>;
export declare const locationInput: z.ZodObject<{
    type: z.ZodString;
    target: z.ZodString;
    presence: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<"required">, z.ZodLiteral<"optional">]>>;
}, "strict", z.ZodTypeAny, {
    type: string;
    target: string;
    presence?: "optional" | "required" | undefined;
}, {
    type: string;
    target: string;
    presence?: "optional" | "required" | undefined;
}>;
export declare function validateRequestBody<T>(req: Request, schema: z.Schema<T>): Promise<T>;
export declare function disallowReadonlyMode(readonly: boolean): void;
export declare function isQueryEntitiesInitialRequest(input: QueryEntitiesRequest | undefined): input is QueryEntitiesInitialRequest;
export declare function isQueryEntitiesCursorRequest(input: QueryEntitiesRequest | undefined): input is QueryEntitiesCursorRequest;
export declare const cursorParser: z.ZodSchema<Cursor>;
export declare function encodeCursor(cursor: Cursor): string;
export declare function decodeCursor(encodedCursor: string): Cursor;
export declare function expandLegacyCompoundRelationsInEntity(entity: Entity): Entity;
/**
 * Given a list of catalog processors, filter out the ones that are disabled
 * through the `catalog.processorOptions` config and sort them by priority.
 */
export declare function filterAndSortProcessors(processors: CatalogProcessor[], config: Config): CatalogProcessor[];
/**
 * Given a list of entity providers, filter out the ones that are disabled
 * through the `catalog.providerOptions` config.
 */
export declare function filterProviders(providers: EntityProvider[], config: Config): EntityProvider[];
