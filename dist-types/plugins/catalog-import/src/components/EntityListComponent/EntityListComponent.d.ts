import { Entity, CompoundEntityRef } from '@backstage/catalog-model';
import { ReactElement } from 'react';
/**
 * Props for {@link EntityListComponent}.
 *
 * @public
 */
export interface EntityListComponentProps {
    locations: Array<{
        target: string;
        entities: (Entity | CompoundEntityRef)[];
    }>;
    locationListItemIcon: (target: string) => ReactElement;
    collapsed?: boolean;
    firstListItem?: ReactElement;
    onItemClick?: (target: string) => void;
    withLinks?: boolean;
}
/**
 * Shows a result list of entities.
 *
 * @public
 */
export declare const EntityListComponent: (props: EntityListComponentProps) => import("react/jsx-runtime").JSX.Element;
