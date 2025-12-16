/** @alpha */
declare const _default: import("@backstage/frontend-plugin-api").OverridableFrontendPlugin<{}, {
    catalogIndex: import("@backstage/core-plugin-api").ExternalRouteRef<undefined, true>;
}, {
    "entity-card:org/group-profile": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        kind: "entity-card";
        name: "group-profile";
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
    "entity-card:org/members-list": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        config: {
            initialRelationAggregation: "direct" | "aggregated" | undefined;
            showAggregateMembersToggle: boolean | undefined;
            filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
            type: "info" | "content" | "summary" | undefined;
        };
        configInput: {
            showAggregateMembersToggle?: boolean | undefined;
            initialRelationAggregation?: "direct" | "aggregated" | undefined;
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
        kind: "entity-card";
        name: "members-list";
        params: {
            loader: () => Promise<JSX.Element>;
            filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
            type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
        };
    }>;
    "entity-card:org/ownership": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        config: {
            initialRelationAggregation: "direct" | "aggregated" | undefined;
            showAggregateMembersToggle: boolean | undefined;
            filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
            type: "info" | "content" | "summary" | undefined;
        };
        configInput: {
            showAggregateMembersToggle?: boolean | undefined;
            initialRelationAggregation?: "direct" | "aggregated" | undefined;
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
        kind: "entity-card";
        name: "ownership";
        params: {
            loader: () => Promise<JSX.Element>;
            filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
            type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
        };
    }>;
    "entity-card:org/user-profile": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        config: {
            maxRelations: number | undefined;
            hideIcons: boolean;
            filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
            type: "info" | "content" | "summary" | undefined;
        };
        configInput: {
            hideIcons?: boolean | undefined;
            maxRelations?: number | undefined;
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
        kind: "entity-card";
        name: "user-profile";
        params: {
            loader: () => Promise<JSX.Element>;
            filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
            type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
        };
    }>;
}>;
export default _default;
export { orgTranslationRef } from './translation';
