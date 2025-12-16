import type { ElementType } from 'react';
import type { TextProps } from './types';
/** @public */
export declare const Text: {
    <T extends ElementType = "p">(props: TextProps<T> & {
        ref?: React.ComponentPropsWithRef<T>["ref"];
    }): React.ReactElement<TextProps<T>, T>;
    displayName: string;
};
