import { Entity } from '@backstage/catalog-model';
import { JsonValue } from '@backstage/types';
import { ScmIntegrationRegistry } from '@backstage/integration';
import { LocationSpec } from '@backstage/plugin-catalog-common';
import { CatalogProcessor, CatalogProcessorEmit, PlaceholderResolver, PlaceholderResolverParams } from '@backstage/plugin-catalog-node';
import { UrlReaderService } from '@backstage/backend-plugin-api';
/** @public */
export type PlaceholderProcessorOptions = {
    resolvers: Record<string, PlaceholderResolver>;
    reader: UrlReaderService;
    integrations: ScmIntegrationRegistry;
};
/**
 * Traverses raw entity JSON looking for occurrences of $-prefixed placeholders
 * that it then fills in with actual data.
 * @public
 */
export declare class PlaceholderProcessor implements CatalogProcessor {
    private readonly options;
    constructor(options: PlaceholderProcessorOptions);
    getProcessorName(): string;
    preProcessEntity(entity: Entity, location: LocationSpec, emit: CatalogProcessorEmit): Promise<Entity>;
}
export declare function yamlPlaceholderResolver(params: PlaceholderResolverParams): Promise<JsonValue>;
export declare function jsonPlaceholderResolver(params: PlaceholderResolverParams): Promise<JsonValue>;
export declare function textPlaceholderResolver(params: PlaceholderResolverParams): Promise<JsonValue>;
