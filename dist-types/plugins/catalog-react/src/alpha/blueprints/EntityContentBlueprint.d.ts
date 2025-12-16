import { RouteRef } from '@backstage/frontend-plugin-api';
import { defaultEntityContentGroups } from './extensionData';
import { EntityPredicate } from '../predicates/types';
import { Entity } from '@backstage/catalog-model';
/**
 * @alpha
 * Creates an EntityContent extension.
 */
export declare const EntityContentBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "entity-content";
    params: {
        /**
         * @deprecated Use the `path` param instead.
         */
        defaultPath?: [Error: `Use the 'path' param instead`];
        path: string;
        /**
         * @deprecated Use the `path` param instead.
         */
        defaultTitle?: [Error: `Use the 'title' param instead`];
        title: string;
        /**
         * @deprecated Use the `path` param instead.
         */
        defaultGroup?: [Error: `Use the 'group' param instead`];
        group?: keyof typeof defaultEntityContentGroups | (string & {});
        loader: () => Promise<JSX.Element>;
        routeRef?: RouteRef;
        filter?: string | EntityPredicate | ((entity: Entity) => boolean);
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "core.routing.path", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<RouteRef<import("@backstage/frontend-plugin-api").AnyRouteRefParams>, "core.routing.ref", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-content-title", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-content-group", {
        optional: true;
    }>;
    inputs: {};
    config: {
        path: string | undefined;
        title: string | undefined;
        filter: EntityPredicate | undefined;
        group: string | false | undefined;
    };
    configInput: {
        filter?: EntityPredicate | undefined;
        path?: string | undefined;
        title?: string | undefined;
        group?: string | false | undefined;
    };
    dataRefs: {
        title: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<string, "catalog.entity-content-title", {}>;
        filterFunction: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<(entity: Entity) => boolean, "catalog.entity-filter-function", {}>;
        filterExpression: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<string, "catalog.entity-filter-expression", {}>;
        group: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<string, "catalog.entity-content-group", {}>;
    };
}>;
