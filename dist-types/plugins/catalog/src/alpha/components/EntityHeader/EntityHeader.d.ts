import { ReactNode } from 'react';
import { IconComponent } from '@backstage/frontend-plugin-api';
/** @alpha */
export declare function EntityHeader(props: {
    UNSTABLE_extraContextMenuItems?: {
        title: string;
        Icon: IconComponent;
        onClick: () => void;
    }[];
    UNSTABLE_contextMenuOptions?: {
        disableUnregister: boolean | 'visible' | 'hidden' | 'disable';
    };
    contextMenuItems?: React.JSX.Element[];
    /**
     * An array of relation types used to determine the parent entities in the hierarchy.
     * These relations are prioritized in the order provided, allowing for flexible
     * navigation through entity relationships.
     *
     * For example, use relation types like `["partOf", "memberOf", "ownedBy"]` to define how the entity is related to
     * its parents in the Entity Catalog.
     *
     * It adds breadcrumbs in the Entity page to enhance user navigation and context awareness.
     */
    parentEntityRelations?: string[];
    title?: ReactNode;
    subtitle?: ReactNode;
}): import("react/jsx-runtime").JSX.Element;
