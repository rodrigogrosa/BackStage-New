import { ReactNode, FC } from 'react';
/**
 * Props for {@link TechDocsPageWrapper}
 *
 * @public
 */
export type TechDocsPageWrapperProps = {
    children?: ReactNode;
    CustomPageWrapper?: FC<{
        children?: ReactNode;
    }>;
};
/**
 * Component wrapping a TechDocs page with Page and Header components
 *
 * @public
 */
export declare const TechDocsPageWrapper: (props: TechDocsPageWrapperProps) => import("react/jsx-runtime").JSX.Element;
