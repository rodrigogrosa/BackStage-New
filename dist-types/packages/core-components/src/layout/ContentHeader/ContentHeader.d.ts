import { PropsWithChildren, ReactNode } from 'react';
/**
 * TODO: favoriteable capability
 */
/** @public */
export type ContentHeaderClassKey = 'container' | 'leftItemsBox' | 'rightItemsBox' | 'description' | 'title';
type ContentHeaderTitleProps = {
    title?: string;
    className?: string;
};
type ContentHeaderDescriptionProps = {
    description?: string;
    className?: string;
};
type ContentHeaderProps = {
    title?: ContentHeaderTitleProps['title'];
    titleComponent?: ReactNode;
    description?: ContentHeaderDescriptionProps['description'];
    descriptionComponent?: ReactNode;
    textAlign?: 'left' | 'right' | 'center';
};
/**
 *  A header at the top inside a {@link Content}.
 *
 * @public
 *
 */
export declare function ContentHeader(props: PropsWithChildren<ContentHeaderProps>): import("react/jsx-runtime").JSX.Element;
export {};
