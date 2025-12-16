import { BackstageCredentials, LoggerService } from '@backstage/backend-plugin-api';
import { CompoundEntityRef, Entity } from '@backstage/catalog-model';
import { Config } from '@backstage/config';
import { CatalogService } from '@backstage/plugin-catalog-node';
import { TemplateEntityV1beta3 } from '@backstage/plugin-scaffolder-common';
export declare function getWorkingDirectory(config: Config, logger: LoggerService): Promise<string>;
/**
 * Gets the base URL of the entity location that points to the source location
 * of the entity description within a repo. If there is not source location
 * or if it has an invalid type, undefined will be returned instead.
 *
 * For file locations this will return a `file://` URL.
 */
export declare function getEntityBaseUrl(entity: Entity): string | undefined;
/**
 * Will use the provided CatalogApi to go find the given template entity with an additional token.
 * Returns the matching template, or throws a NotFoundError if no such template existed.
 */
export declare function findTemplate(options: {
    entityRef: CompoundEntityRef;
    catalog: CatalogService;
    credentials: BackstageCredentials;
}): Promise<TemplateEntityV1beta3>;
/**
 * Takes a single unknown parameter and makes sure that it's a single string or
 * an array of strings, and returns as an array.
 */
export declare function parseStringsParam(param: unknown, paramName: string): string[] | undefined;
export declare function parseNumberParam(param: unknown, paramName: string): number[] | undefined;
export declare function flattenParams<T>(...params: (undefined | T | T[])[]): T[];
