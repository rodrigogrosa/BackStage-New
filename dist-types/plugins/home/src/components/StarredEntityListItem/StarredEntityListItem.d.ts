import { Entity } from '@backstage/catalog-model';
type EntityListItemProps = {
    entity: Entity;
    onToggleStarredEntity: (entity: Entity) => void;
    showKind?: boolean;
};
export declare const StarredEntityListItem: ({ entity, onToggleStarredEntity, showKind, }: EntityListItemProps) => import("react/jsx-runtime").JSX.Element;
export {};
