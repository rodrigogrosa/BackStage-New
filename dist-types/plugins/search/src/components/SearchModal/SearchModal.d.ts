import { ReactNode } from 'react';
import { SearchResultSet } from '@backstage/plugin-search-common';
/**
 * @public
 */
export interface SearchModalChildrenProps {
    /**
     * A function that should be invoked when navigating away from the modal.
     */
    toggleModal: () => void;
    /**
     * Ability to provide custom components to render the result items
     */
    resultItemComponents?: ReactNode | ((resultSet: SearchResultSet) => JSX.Element);
}
/**
 * @public
 */
export interface SearchModalProps {
    /**
     * If true, it renders the modal.
     */
    open?: boolean;
    /**
     * This is supposed to be used together with the open prop.
     * If `hidden` is true, it hides the modal.
     * If `open` is false, the value of `hidden` has no effect on the modal.
     * Use `open` for controlling whether the modal should be rendered or not.
     */
    hidden?: boolean;
    /**
     * a function invoked when a search item is pressed or when the dialog
     * should be closed.
     */
    toggleModal: () => void;
    /**
     * A function that returns custom content to render in the search modal in
     * place of the default.
     */
    children?: (props: SearchModalChildrenProps) => JSX.Element;
    /**
     * Optional ability to pass in result item component renderers.
     */
    resultItemComponents?: SearchModalChildrenProps['resultItemComponents'];
}
export declare const Modal: ({ toggleModal, resultItemComponents, }: SearchModalChildrenProps) => import("react/jsx-runtime").JSX.Element;
/**
 * @public
 */
export declare const SearchModal: (props: SearchModalProps) => import("react/jsx-runtime").JSX.Element;
