import { EntityCardType } from './extensionData';
import { EntityPredicate } from '../predicates';
import { Entity } from '@backstage/catalog-model';
/**
 * @alpha
 * A blueprint for creating cards for the entity pages in the catalog.
 */
export declare const EntityCardBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "entity-card";
    params: {
        loader: () => Promise<JSX.Element>;
        filter?: string | EntityPredicate | ((entity: Entity) => boolean);
        type?: EntityCardType;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<EntityCardType, "catalog.entity-card-type", {
        optional: true;
    }>;
    inputs: {};
    config: {
        filter: EntityPredicate | undefined;
        type: "info" | "content" | "summary" | undefined;
    };
    configInput: {
        filter?: EntityPredicate | undefined;
        type?: "info" | "content" | "summary" | undefined;
    };
    dataRefs: {
        filterFunction: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<(entity: Entity) => boolean, "catalog.entity-filter-function", {}>;
        filterExpression: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<string, "catalog.entity-filter-expression", {}>;
        type: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<EntityCardType, "catalog.entity-card-type", {}>;
    };
}>;
