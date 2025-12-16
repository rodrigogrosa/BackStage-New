import { ComponentProps } from 'react';
/** @public */
export interface SkeletonProps extends ComponentProps<'div'> {
    width?: number | string;
    height?: number | string;
    rounded?: boolean;
}
