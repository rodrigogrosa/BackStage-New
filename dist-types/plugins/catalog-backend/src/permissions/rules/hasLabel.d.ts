/**
 * A catalog {@link @backstage/plugin-permission-node#PermissionRule} which
 * filters for entities with a specified label in its metadata.
 * @alpha
 */
export declare const hasLabel: import("@backstage/plugin-permission-node").PermissionRule<import("@backstage/catalog-model").Entity, import("@backstage/plugin-catalog-node").EntitiesSearchFilter, "catalog-entity", {
    label: string;
    value?: string | undefined;
}>;
