import { ReactNode } from 'react';
import { CompoundEntityRef } from '@backstage/catalog-model';
import { TechDocsReaderPageRenderFunction } from '../../../types';
import { ThemeOptions } from '@material-ui/core/styles';
/**
 * Props for {@link TechDocsReaderLayout}
 * @public
 */
export type TechDocsReaderLayoutProps = {
    /**
     * Show or hide the header, defaults to true.
     */
    withHeader?: boolean;
    /**
     * Show or hide the content search bar, defaults to true.
     */
    withSearch?: boolean;
};
/**
 * Default TechDocs reader page structure composed with a header and content
 * @public
 */
export declare const TechDocsReaderLayout: (props: TechDocsReaderLayoutProps) => import("react/jsx-runtime").JSX.Element;
/**
 * @public
 */
export type TechDocsReaderPageProps = {
    entityRef?: CompoundEntityRef;
    children?: TechDocsReaderPageRenderFunction | ReactNode;
    overrideThemeOptions?: Partial<ThemeOptions>;
};
/**
 * An addon-aware implementation of the TechDocsReaderPage.
 *
 * @public
 */
export declare const TechDocsReaderPage: (props: TechDocsReaderPageProps) => import("react/jsx-runtime").JSX.Element;
