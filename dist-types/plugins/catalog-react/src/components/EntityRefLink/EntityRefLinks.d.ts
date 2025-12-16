import { Entity, CompoundEntityRef } from '@backstage/catalog-model';
import { LinkProps } from '@backstage/core-components';
/**
 * Props for {@link EntityRefLink}.
 *
 * @public
 */
export type EntityRefLinksProps<TRef extends string | CompoundEntityRef | Entity> = {
    defaultKind?: string;
    entityRefs: TRef[];
    hideIcons?: boolean;
    /** @deprecated This option is no longer used; presentation is handled by entityPresentationApiRef instead */
    fetchEntities?: boolean;
    /** @deprecated This option is no longer used; presentation is handled by entityPresentationApiRef instead */
    getTitle?(entity: TRef): string | undefined;
} & Omit<LinkProps, 'to'>;
/**
 * Shows a list of clickable links to entities.
 *
 * @public
 */
export declare function EntityRefLinks<TRef extends string | CompoundEntityRef | Entity>(props: EntityRefLinksProps<TRef>): import("react/jsx-runtime").JSX.Element;
