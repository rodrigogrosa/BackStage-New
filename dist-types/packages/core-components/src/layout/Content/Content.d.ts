import { PropsWithChildren } from 'react';
/** @public */
export type BackstageContentClassKey = 'root' | 'stretch' | 'noPadding';
type Props = {
    stretch?: boolean;
    noPadding?: boolean;
    className?: string;
};
/**
 * The main content part inside a {@link Page}.
 *
 * @public
 *
 */
export declare function Content(props: PropsWithChildren<Props>): import("react/jsx-runtime").JSX.Element;
export {};
