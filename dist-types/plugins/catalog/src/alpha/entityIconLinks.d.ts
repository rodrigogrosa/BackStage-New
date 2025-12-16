declare const _default: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-icon-link";
    name: "view-source";
    config: {
        label: string | undefined;
        title: string | undefined;
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        title?: string | undefined;
        label?: string | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<() => import("@backstage/core-components").IconLinkVerticalProps, "entity-icon-link-props", {}>;
    inputs: {};
    params: {
        useProps: () => Omit<import("@backstage/core-components").IconLinkVerticalProps, "color">;
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
    };
}>[];
export default _default;
