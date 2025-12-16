import { IconLinkVerticalProps } from '@backstage/core-components';
import { EntityPredicate } from '../predicates/types';
import { Entity } from '@backstage/catalog-model';
/** @alpha */
export declare const EntityIconLinkBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "entity-icon-link";
    params: {
        useProps: () => Omit<IconLinkVerticalProps, "color">;
        filter?: EntityPredicate | ((entity: Entity) => boolean);
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<() => IconLinkVerticalProps, "entity-icon-link-props", {}>;
    inputs: {};
    config: {
        label: string | undefined;
        title: string | undefined;
        filter: EntityPredicate | undefined;
    };
    configInput: {
        filter?: EntityPredicate | undefined;
        title?: string | undefined;
        label?: string | undefined;
    };
    dataRefs: {
        useProps: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<() => IconLinkVerticalProps, "entity-icon-link-props", {}>;
        filterFunction: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<(entity: Entity) => boolean, "catalog.entity-filter-function", {}>;
        filterExpression: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<string, "catalog.entity-filter-expression", {}>;
    };
}>;
