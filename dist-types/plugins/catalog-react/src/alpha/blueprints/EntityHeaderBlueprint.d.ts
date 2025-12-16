import { EntityPredicate } from '../predicates/types';
import { Entity } from '@backstage/catalog-model';
/** @alpha */
export declare const EntityHeaderBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "entity-header";
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: EntityPredicate | ((entity: Entity) => boolean);
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {
        optional: true;
    }>;
    inputs: {};
    config: {
        filter: EntityPredicate | undefined;
    };
    configInput: {
        filter?: EntityPredicate | undefined;
    };
    dataRefs: {
        filterFunction: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<(entity: Entity) => boolean, "catalog.entity-filter-function", {}>;
        element: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}>;
    };
}>;
