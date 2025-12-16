import { ReactNode } from 'react';
/**
 * Props for {@link AboutField}.
 *
 * @public
 */
export interface AboutFieldProps {
    label: string;
    value?: string;
    gridSizes?: Record<string, number>;
    children?: ReactNode;
    className?: string;
}
/** @public */
export declare function AboutField(props: AboutFieldProps): import("react/jsx-runtime").JSX.Element;
