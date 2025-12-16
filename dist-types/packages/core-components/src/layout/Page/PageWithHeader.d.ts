import { PropsWithChildren, ComponentProps } from 'react';
import { Header } from '../Header';
type PageWithHeaderProps = ComponentProps<typeof Header> & {
    themeId: string;
};
export declare function PageWithHeader(props: PropsWithChildren<PageWithHeaderProps>): import("react/jsx-runtime").JSX.Element;
export {};
