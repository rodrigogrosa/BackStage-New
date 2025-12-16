declare const _default: import("@backstage/frontend-plugin-api").OverridableFrontendPlugin<{
    catalogGraph: import("@backstage/core-plugin-api").RouteRef<undefined>;
}, {
    catalogEntity: import("@backstage/core-plugin-api").ExternalRouteRef<{
        name: string;
        kind: string;
        namespace: string;
    }, true>;
}, {
    "api:catalog-graph": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        kind: "api";
        name: undefined;
        config: {};
        configInput: {};
        output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").AnyApiFactory, "core.api.factory", {}>;
        inputs: {};
        params: <TApi, TImpl extends TApi, TDeps extends { [name in string]: unknown; }>(params: import("@backstage/frontend-plugin-api").ApiFactory<TApi, TImpl, TDeps>) => import("@backstage/frontend-plugin-api").ExtensionBlueprintParams<import("@backstage/frontend-plugin-api").AnyApiFactory>;
    }>;
    "entity-card:catalog-graph/relations": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        config: {
            kinds: string[] | undefined;
            relations: string[] | undefined;
            maxDepth: number | undefined;
            unidirectional: boolean | undefined;
            mergeRelations: boolean | undefined;
            direction: "TB" | "BT" | "LR" | "RL" | undefined;
            relationPairs: [string, string][] | undefined;
            zoom: "disabled" | "enabled" | "enable-on-click" | undefined;
            curve: "curveStepBefore" | "curveMonotoneX" | undefined;
            title: string | undefined;
            height: number | undefined;
            filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
            type: "info" | "content" | "summary" | undefined;
        };
        configInput: {
            title?: string | undefined;
            height?: number | undefined;
            direction?: "TB" | "BT" | "LR" | "RL" | undefined;
            zoom?: "disabled" | "enabled" | "enable-on-click" | undefined;
            curve?: "curveStepBefore" | "curveMonotoneX" | undefined;
            relations?: string[] | undefined;
            maxDepth?: number | undefined;
            kinds?: string[] | undefined;
            mergeRelations?: boolean | undefined;
            relationPairs?: [string, string][] | undefined;
            unidirectional?: boolean | undefined;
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
        name: "relations";
        params: {
            loader: () => Promise<JSX.Element>;
            filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
            type?: import("@backstage/plugin-catalog-react/alpha").EntityCardType;
        };
    }>;
    "page:catalog-graph": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        config: {
            selectedKinds: string[] | undefined;
            selectedRelations: string[] | undefined;
            rootEntityRefs: string[] | undefined;
            maxDepth: number | undefined;
            unidirectional: boolean | undefined;
            mergeRelations: boolean | undefined;
            direction: "TB" | "BT" | "LR" | "RL" | undefined;
            showFilters: boolean | undefined;
            curve: "curveStepBefore" | "curveMonotoneX" | undefined;
            kinds: string[] | undefined;
            relations: string[] | undefined;
            relationPairs: [string, string][] | undefined;
            zoom: "disabled" | "enabled" | "enable-on-click" | undefined;
            path: string | undefined;
        };
        configInput: {
            direction?: "TB" | "BT" | "LR" | "RL" | undefined;
            zoom?: "disabled" | "enabled" | "enable-on-click" | undefined;
            curve?: "curveStepBefore" | "curveMonotoneX" | undefined;
            relations?: string[] | undefined;
            rootEntityRefs?: string[] | undefined;
            maxDepth?: number | undefined;
            kinds?: string[] | undefined;
            mergeRelations?: boolean | undefined;
            relationPairs?: [string, string][] | undefined;
            unidirectional?: boolean | undefined;
            selectedRelations?: string[] | undefined;
            selectedKinds?: string[] | undefined;
            showFilters?: boolean | undefined;
            path?: string | undefined;
        };
        output: import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "core.routing.path", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").RouteRef<import("@backstage/frontend-plugin-api").AnyRouteRefParams>, "core.routing.ref", {
            optional: true;
        }>;
        inputs: {};
        kind: "page";
        name: undefined;
        params: {
            defaultPath?: [Error: `Use the 'path' param instead`];
            path: string;
            loader: () => Promise<JSX.Element>;
            routeRef?: import("@backstage/frontend-plugin-api").RouteRef;
        };
    }>;
}>;
export default _default;
export { catalogGraphTranslationRef } from './translation';
