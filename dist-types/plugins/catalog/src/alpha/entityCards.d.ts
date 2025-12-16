import { IconLinkVerticalProps } from '@backstage/core-components';
export declare const catalogAboutEntityCard: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type: "info" | "content" | "summary" | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type?: "info" | "content" | "summary" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/plugin-catalog-react/alpha").EntityCardType, "catalog.entity-card-type", {
        optional: true;
    }>;
    inputs: {
        iconLinks: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
            optional: true;
        }> | import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<string, "catalog.entity-filter-expression", {
            optional: true;
        }> | import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<() => IconLinkVerticalProps, "entity-icon-link-props", {}>, {
            singleton: false;
            optional: false;
        }>;
    };
    kind: "entity-card";
    name: "about";
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
    };
}>;
export declare const catalogLinksEntityCard: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-card";
    name: "links";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type: "info" | "content" | "summary" | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type?: "info" | "content" | "summary" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/plugin-catalog-react/alpha").EntityCardType, "catalog.entity-card-type", {
        optional: true;
    }>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
    };
}>;
export declare const catalogLabelsEntityCard: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-card";
    name: "labels";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type: "info" | "content" | "summary" | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type?: "info" | "content" | "summary" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/plugin-catalog-react/alpha").EntityCardType, "catalog.entity-card-type", {
        optional: true;
    }>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
    };
}>;
export declare const catalogDependsOnComponentsEntityCard: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-card";
    name: "depends-on-components";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type: "info" | "content" | "summary" | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type?: "info" | "content" | "summary" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/plugin-catalog-react/alpha").EntityCardType, "catalog.entity-card-type", {
        optional: true;
    }>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
    };
}>;
export declare const catalogDependsOnResourcesEntityCard: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-card";
    name: "depends-on-resources";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type: "info" | "content" | "summary" | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type?: "info" | "content" | "summary" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/plugin-catalog-react/alpha").EntityCardType, "catalog.entity-card-type", {
        optional: true;
    }>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
    };
}>;
export declare const catalogHasComponentsEntityCard: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-card";
    name: "has-components";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type: "info" | "content" | "summary" | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type?: "info" | "content" | "summary" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/plugin-catalog-react/alpha").EntityCardType, "catalog.entity-card-type", {
        optional: true;
    }>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
    };
}>;
export declare const catalogHasResourcesEntityCard: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-card";
    name: "has-resources";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type: "info" | "content" | "summary" | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type?: "info" | "content" | "summary" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/plugin-catalog-react/alpha").EntityCardType, "catalog.entity-card-type", {
        optional: true;
    }>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
    };
}>;
export declare const catalogHasSubcomponentsEntityCard: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-card";
    name: "has-subcomponents";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type: "info" | "content" | "summary" | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type?: "info" | "content" | "summary" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/plugin-catalog-react/alpha").EntityCardType, "catalog.entity-card-type", {
        optional: true;
    }>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
    };
}>;
export declare const catalogHasSubdomainsEntityCard: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-card";
    name: "has-subdomains";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type: "info" | "content" | "summary" | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type?: "info" | "content" | "summary" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/plugin-catalog-react/alpha").EntityCardType, "catalog.entity-card-type", {
        optional: true;
    }>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
    };
}>;
export declare const catalogHasSystemsEntityCard: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-card";
    name: "has-systems";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type: "info" | "content" | "summary" | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type?: "info" | "content" | "summary" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/plugin-catalog-react/alpha").EntityCardType, "catalog.entity-card-type", {
        optional: true;
    }>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
    };
}>;
declare const _default: (import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type: "info" | "content" | "summary" | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type?: "info" | "content" | "summary" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/plugin-catalog-react/alpha").EntityCardType, "catalog.entity-card-type", {
        optional: true;
    }>;
    inputs: {
        iconLinks: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
            optional: true;
        }> | import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<string, "catalog.entity-filter-expression", {
            optional: true;
        }> | import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<() => IconLinkVerticalProps, "entity-icon-link-props", {}>, {
            singleton: false;
            optional: false;
        }>;
    };
    kind: "entity-card";
    name: "about";
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
    };
}> | import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-card";
    name: "links";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type: "info" | "content" | "summary" | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type?: "info" | "content" | "summary" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/plugin-catalog-react/alpha").EntityCardType, "catalog.entity-card-type", {
        optional: true;
    }>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
    };
}> | import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-card";
    name: "labels";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type: "info" | "content" | "summary" | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type?: "info" | "content" | "summary" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/plugin-catalog-react/alpha").EntityCardType, "catalog.entity-card-type", {
        optional: true;
    }>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
    };
}> | import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-card";
    name: "depends-on-components";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type: "info" | "content" | "summary" | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type?: "info" | "content" | "summary" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/plugin-catalog-react/alpha").EntityCardType, "catalog.entity-card-type", {
        optional: true;
    }>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
    };
}> | import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-card";
    name: "depends-on-resources";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type: "info" | "content" | "summary" | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type?: "info" | "content" | "summary" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/plugin-catalog-react/alpha").EntityCardType, "catalog.entity-card-type", {
        optional: true;
    }>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
    };
}> | import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-card";
    name: "has-components";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type: "info" | "content" | "summary" | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type?: "info" | "content" | "summary" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/plugin-catalog-react/alpha").EntityCardType, "catalog.entity-card-type", {
        optional: true;
    }>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
    };
}> | import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-card";
    name: "has-resources";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type: "info" | "content" | "summary" | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type?: "info" | "content" | "summary" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/plugin-catalog-react/alpha").EntityCardType, "catalog.entity-card-type", {
        optional: true;
    }>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
    };
}> | import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-card";
    name: "has-subcomponents";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type: "info" | "content" | "summary" | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type?: "info" | "content" | "summary" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/plugin-catalog-react/alpha").EntityCardType, "catalog.entity-card-type", {
        optional: true;
    }>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
    };
}> | import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-card";
    name: "has-subdomains";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type: "info" | "content" | "summary" | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type?: "info" | "content" | "summary" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/plugin-catalog-react/alpha").EntityCardType, "catalog.entity-card-type", {
        optional: true;
    }>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
    };
}> | import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "entity-card";
    name: "has-systems";
    config: {
        filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type: "info" | "content" | "summary" | undefined;
    };
    configInput: {
        filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        type?: "info" | "content" | "summary" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/plugin-catalog-react/alpha").EntityCardType, "catalog.entity-card-type", {
        optional: true;
    }>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
    };
}>)[];
export default _default;
