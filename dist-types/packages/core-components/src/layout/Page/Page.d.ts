import { ReactNode } from 'react';
export type PageClassKey = 'root';
type Props = {
    themeId: string;
    className?: string;
    children?: ReactNode;
};
export declare function Page(props: Props): import("react/jsx-runtime").JSX.Element;
export {};
