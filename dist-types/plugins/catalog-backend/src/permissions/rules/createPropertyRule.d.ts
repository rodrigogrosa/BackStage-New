export declare const createPropertyRule: (propertyType: "metadata" | "spec") => import("@backstage/plugin-permission-node").PermissionRule<import("@backstage/catalog-model").Entity, import("@backstage/plugin-catalog-node").EntitiesSearchFilter, "catalog-entity", {
    key: string;
    value?: string | undefined;
}>;
