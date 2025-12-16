import { RelationPairs } from '../lib/types';
import { CatalogGraphApi, DefaultRelations } from './CatalogGraphApi';
/**
 * Options for the {@link DefaultCatalogGraphApi}.
 *
 * @public
 */
export interface DefaultCatalogGraphApiOptions {
    readonly knownRelations?: string[];
    readonly knownRelationPairs?: RelationPairs;
    readonly defaultRelationTypes?: DefaultRelations;
}
/**
 * The default implementation of the {@link CatalogGraphApi}.
 *
 * @public
 */
export declare class DefaultCatalogGraphApi implements CatalogGraphApi {
    readonly knownRelations: string[];
    readonly knownRelationPairs: [string, string][];
    readonly defaultRelations: string[];
    constructor(options?: DefaultCatalogGraphApiOptions);
}
