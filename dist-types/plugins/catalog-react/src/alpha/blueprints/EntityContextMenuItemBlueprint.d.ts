import { ReactNode, JSX } from 'react';
import { EntityPredicate } from '../predicates/types';
import type { Entity } from '@backstage/catalog-model';
/** @alpha */
export type UseProps = () => {
    title: ReactNode;
    href: string;
    disabled?: boolean;
} | {
    title: ReactNode;
    onClick: () => void | Promise<void>;
    disabled?: boolean;
};
/** @alpha */
export type EntityContextMenuItemParams = {
    useProps: UseProps;
    icon: JSX.Element;
    filter?: EntityPredicate | ((entity: Entity) => boolean);
};
/** @alpha */
export declare const EntityContextMenuItemBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "entity-context-menu-item";
    params: EntityContextMenuItemParams;
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: Entity) => boolean, "catalog.entity-filter-function", {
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
    };
}>;
