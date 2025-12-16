/**
 * A catalog {@link @backstage/plugin-permission-node#PermissionRule} which
 * filters for entities with a specified kind.
 * @alpha
 */
export declare const isEntityKind: import("@backstage/plugin-permission-node").PermissionRule<import("@backstage/catalog-model").Entity, import("@backstage/plugin-catalog-node").EntitiesSearchFilter, "catalog-entity", {
    kinds: string[];
}>;
