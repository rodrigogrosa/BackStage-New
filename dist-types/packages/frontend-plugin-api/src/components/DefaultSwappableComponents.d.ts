import { ErrorDisplayProps, NotFoundErrorPageProps, ProgressProps } from '../types';
/**
 * @public
 */
export declare const Progress: {
    (props: ProgressProps): JSX.Element | null;
    ref: import("@backstage/frontend-plugin-api").SwappableComponentRef<ProgressProps, ProgressProps>;
};
/**
 * @public
 */
export declare const NotFoundErrorPage: {
    (props: NotFoundErrorPageProps): JSX.Element | null;
    ref: import("@backstage/frontend-plugin-api").SwappableComponentRef<NotFoundErrorPageProps, NotFoundErrorPageProps>;
};
/**
 * @public
 */
export declare const ErrorDisplay: {
    (props: ErrorDisplayProps): JSX.Element | null;
    ref: import("@backstage/frontend-plugin-api").SwappableComponentRef<ErrorDisplayProps, ErrorDisplayProps>;
};
