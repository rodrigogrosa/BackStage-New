import { ReactElement, PropsWithChildren } from 'react';
import { Entity } from '@backstage/catalog-model';
/**
 * Helper that takes in entity and returns true/false if TechDocs is available for the entity
 *
 * @public
 */
export declare const isTechDocsAvailable: (entity: Entity) => boolean;
/**
 * Responsible for registering routes for TechDocs, TechDocs Homepage and separate TechDocs page
 *
 * @public
 */
export declare const Router: () => import("react/jsx-runtime").JSX.Element;
export declare const TechDocsReaderRouter: (props: PropsWithChildren) => ReactElement<any, string | import("react").JSXElementConstructor<any>> | null;
export declare const EmbeddedDocsRouter: (props: PropsWithChildren<{
    emptyState?: ReactElement;
    withSearch?: boolean;
}>) => import("react/jsx-runtime").JSX.Element | null;
/**
 * Responsible for registering route to view docs on Entity page
 *
 * @public
 */
export declare const LegacyEmbeddedDocsRouter: ({ children, withSearch, }: PropsWithChildren<{
    withSearch?: boolean;
}>) => import("react/jsx-runtime").JSX.Element;
