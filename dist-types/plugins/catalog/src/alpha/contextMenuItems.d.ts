export declare const copyEntityUrlContextMenuItem: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-context-menu-item";
    name: "copy-entity-url";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }>;
    inputs: {};
    params: import("@backstage/plugin-catalog-react/alpha").EntityContextMenuItemParams;
}>;
export declare const inspectEntityContextMenuItem: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-context-menu-item";
    name: "inspect-entity";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }>;
    inputs: {};
    params: import("@backstage/plugin-catalog-react/alpha").EntityContextMenuItemParams;
}>;
export declare const unregisterEntityContextMenuItem: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-context-menu-item";
    name: "unregister-entity";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }>;
    inputs: {};
    params: import("@backstage/plugin-catalog-react/alpha").EntityContextMenuItemParams;
}>;
declare const _default: (import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-context-menu-item";
    name: "copy-entity-url";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }>;
    inputs: {};
    params: import("@backstage/plugin-catalog-react/alpha").EntityContextMenuItemParams;
}> | import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-context-menu-item";
    name: "inspect-entity";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }>;
    inputs: {};
    params: import("@backstage/plugin-catalog-react/alpha").EntityContextMenuItemParams;
}> | import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-context-menu-item";
    name: "unregister-entity";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }>;
    inputs: {};
    params: import("@backstage/plugin-catalog-react/alpha").EntityContextMenuItemParams;
}>)[];
export default _default;
