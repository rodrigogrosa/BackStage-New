import { ReactNode } from 'react';
import { AppNode } from '../apis';
/** @public */
export interface ExtensionBoundaryProps {
    errorPresentation?: 'error-api' | 'error-display';
    node: AppNode;
    children: ReactNode;
}
/** @public */
export declare function ExtensionBoundary(props: ExtensionBoundaryProps): import("react/jsx-runtime").JSX.Element;
/** @public */
export declare namespace ExtensionBoundary {
    function lazy(appNode: AppNode, loader: () => Promise<JSX.Element>): JSX.Element;
    function lazyComponent<TProps extends {}>(appNode: AppNode, loader: () => Promise<(props: TProps) => JSX.Element>): (props: TProps) => JSX.Element;
}
