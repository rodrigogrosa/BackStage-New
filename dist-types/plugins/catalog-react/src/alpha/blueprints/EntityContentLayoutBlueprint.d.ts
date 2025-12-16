import { EntityCardType } from './extensionData';
import { JSX } from 'react';
import { EntityPredicate } from '../predicates/types';
import { Entity } from '@backstage/catalog-model';
/** @alpha */
export interface EntityContentLayoutProps {
    cards: Array<{
        type?: EntityCardType;
        element: JSX.Element;
    }>;
}
/** @alpha */
export declare const EntityContentLayoutBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "entity-content-layout";
    params: {
        filter?: string | EntityPredicate | ((entity: Entity) => boolean);
        loader: () => Promise<(props: EntityContentLayoutProps) => JSX.Element>;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: Entity) => boolean, "catalog.entity-filter-function", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
        optional: true;
    }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(props: EntityContentLayoutProps) => React.JSX.Element, "catalog.entity-content-layout.component", {}>;
    inputs: {};
    config: {
        type: string | undefined;
        filter: EntityPredicate | undefined;
    };
    configInput: {
        filter?: EntityPredicate | undefined;
        type?: string | undefined;
    };
    dataRefs: {
        filterFunction: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<(entity: Entity) => boolean, "catalog.entity-filter-function", {}>;
        filterExpression: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<string, "catalog.entity-filter-expression", {}>;
        component: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<(props: EntityContentLayoutProps) => React.JSX.Element, "catalog.entity-content-layout.component", {}>;
    };
}>;
