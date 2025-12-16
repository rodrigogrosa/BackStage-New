import { Entity } from '@backstage/catalog-model';
import { SearchResultListItemExtensionProps } from '@backstage/plugin-search-react';
import { AboutCardProps } from './components/AboutCard';
import { DefaultCatalogPageProps } from './components/CatalogPage';
import { DependencyOfComponentsCardProps } from './components/DependencyOfComponentsCard';
import { DependsOnComponentsCardProps } from './components/DependsOnComponentsCard';
import { DependsOnResourcesCardProps } from './components/DependsOnResourcesCard';
import { HasComponentsCardProps } from './components/HasComponentsCard';
import { HasResourcesCardProps } from './components/HasResourcesCard';
import { HasSubcomponentsCardProps } from './components/HasSubcomponentsCard';
import { HasSubdomainsCardProps } from './components/HasSubdomainsCard';
import { HasSystemsCardProps } from './components/HasSystemsCard';
import { RelatedEntitiesCardProps } from './components/RelatedEntitiesCard';
import { CatalogSearchResultListItemProps } from './components/CatalogSearchResultListItem';
/** @public */
export declare const catalogPlugin: import("@backstage/core-plugin-api").BackstagePlugin<{
    catalogIndex: import("@backstage/core-plugin-api").RouteRef<undefined>;
    catalogEntity: import("@backstage/core-plugin-api").RouteRef<{
        name: string;
        kind: string;
        namespace: string;
    }>;
}, {
    createComponent: import("@backstage/core-plugin-api").ExternalRouteRef<undefined, true>;
    viewTechDoc: import("@backstage/core-plugin-api").ExternalRouteRef<{
        name: string;
        kind: string;
        namespace: string;
    }, true>;
    createFromTemplate: import("@backstage/core-plugin-api").ExternalRouteRef<{
        namespace: string;
        templateName: string;
    }, true>;
    unregisterRedirect: import("@backstage/core-plugin-api").ExternalRouteRef<undefined, true>;
}>;
/** @public */
export declare const CatalogIndexPage: (props: DefaultCatalogPageProps) => JSX.Element;
/** @public */
export declare const CatalogEntityPage: () => JSX.Element;
/**
 * An example About card to show at the top of entity pages.
 *
 * @public
 * @remarks
 *
 * This card collects some high level information about the entity, but is just
 * an example component. Many organizations will want to replace it with a
 * custom card that is more tailored to their specific needs. The card itself is
 * not extremely customizable; feel free to make a copy of it as a starting
 * point if you like.
 */
export declare const EntityAboutCard: (props: AboutCardProps) => JSX.Element;
/** @public */
export declare const EntityLinksCard: (props: import(".").EntityLinksCardProps) => import("react/jsx-runtime").JSX.Element;
/** @public */
export declare const EntityLabelsCard: (props: import(".").EntityLabelsCardProps) => import("react/jsx-runtime").JSX.Element;
/** @public */
export declare const EntityHasSystemsCard: (props: HasSystemsCardProps) => JSX.Element;
/** @public */
export declare const EntityHasComponentsCard: (props: HasComponentsCardProps) => JSX.Element;
/** @public */
export declare const EntityHasSubcomponentsCard: (props: HasSubcomponentsCardProps) => JSX.Element;
/** @public */
export declare const EntityHasSubdomainsCard: (props: HasSubdomainsCardProps) => JSX.Element;
/** @public */
export declare const EntityHasResourcesCard: (props: HasResourcesCardProps) => JSX.Element;
/** @public */
export declare const EntityDependsOnComponentsCard: (props: DependsOnComponentsCardProps) => JSX.Element;
/** @public */
export declare const EntityDependencyOfComponentsCard: (props: DependencyOfComponentsCardProps) => JSX.Element;
/** @public */
export declare const EntityDependsOnResourcesCard: (props: DependsOnResourcesCardProps) => JSX.Element;
/** @public */
export declare const RelatedEntitiesCard: <T extends Entity>(props: RelatedEntitiesCardProps<T>) => JSX.Element;
/** @public */
export declare const CatalogSearchResultListItem: (props: SearchResultListItemExtensionProps<CatalogSearchResultListItemProps>) => JSX.Element | null;
