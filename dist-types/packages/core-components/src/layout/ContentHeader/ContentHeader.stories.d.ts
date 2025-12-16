import { ReactNode } from 'react';
import { ContentHeader } from '../ContentHeader';
declare const _default: {
    title: string;
    component: typeof ContentHeader;
};
export default _default;
type ContentHeaderProps = {
    title?: string;
    titleComponent?: ReactNode;
    description?: string;
    textAlign?: 'left' | 'right' | 'center';
};
export declare const Default: {
    (args: ContentHeaderProps): import("react/jsx-runtime").JSX.Element;
    args: {
        title: string;
        description: string;
    };
};
export declare const Left: {
    (args: ContentHeaderProps): import("react/jsx-runtime").JSX.Element;
    args: {
        title: string;
        description: string;
        textAlign: string;
    };
};
export declare const Right: {
    (args: ContentHeaderProps): import("react/jsx-runtime").JSX.Element;
    args: {
        title: string;
        description: string;
        textAlign: string;
    };
};
export declare const Center: {
    (args: ContentHeaderProps): import("react/jsx-runtime").JSX.Element;
    args: {
        title: string;
        description: string;
        textAlign: string;
    };
};
