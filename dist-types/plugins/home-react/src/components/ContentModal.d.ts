import { JSX } from 'react';
/** @public */
export type PluginHomeContentModalClassKey = 'contentModal' | 'linkText';
export declare const useStyles: (props?: any) => import("@material-ui/styles").ClassNameMap<"contentModal" | "linkText">;
/**
 * Props customizing the <ContentModal/> component.
 *
 * @public
 */
export type ContentModalProps = {
    modalContent: JSX.Element;
    linkContent: string | JSX.Element;
};
/**
 * A component to expand given content into a full screen modal.
 *
 * @public
 */
export declare const ContentModal: (props: ContentModalProps) => import("react/jsx-runtime").JSX.Element;
