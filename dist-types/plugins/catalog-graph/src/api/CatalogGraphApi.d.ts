/**
 * Utility API reference for the {@link CatalogGraphApi}.
 *
 * @public
 */
export declare const catalogGraphApiRef: import("@backstage/frontend-plugin-api").ApiRef<CatalogGraphApi>;
/** @public */
export type DefaultRelationsInclude = {
    include: string[];
};
/** @public */
export type DefaultRelationsExclude = {
    exclude: string[];
};
/**
 * Default relations. Can either be a list of relations to use by default, or
 * a list of relations to _not_ use, i.e. include all other relations.
 *
 * @public
 */
export type DefaultRelations = DefaultRelationsInclude | DefaultRelationsExclude;
/**
 * API for driving catalog imports.
 *
 * @public
 */
export interface CatalogGraphApi {
    /** All known relations */
    readonly knownRelations: string[];
    /** All known relation pairs */
    readonly knownRelationPairs: [string, string][];
    /** The default relations to show in the graph */
    readonly defaultRelations: string[];
}
