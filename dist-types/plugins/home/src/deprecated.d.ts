import { createCardExtension as homeReactCreateCardExtension, CardConfig as homeReactCardConfig, CardExtensionProps as homeReactCardExtensionProps, CardLayout as homeReactCardLayout, CardSettings as homeReactCardSettings, ComponentParts as homeReactComponentParts, ComponentRenderer as homeReactComponentRenderer, RendererProps as homeReactRendererProps } from '@backstage/plugin-home-react';
/**
 * @public
 * @deprecated Import from `@backstage/plugin-home-react` instead
 */
export declare const createCardExtension: typeof homeReactCreateCardExtension;
/**
 * @public
 * @deprecated Import from `@backstage/plugin-home-react` instead
 */
export type CardExtensionProps<T> = homeReactCardExtensionProps<T>;
/**
 * @public
 * @deprecated Import from `@backstage/plugin-home-react` instead
 */
export type CardLayout = homeReactCardLayout;
/**
 * @public
 * @deprecated Import from `@backstage/plugin-home-react` instead
 */
export type CardSettings = homeReactCardSettings;
/**
 * @public
 * @deprecated Import from `@backstage/plugin-home-react` instead
 */
export type CardConfig = homeReactCardConfig;
/**
 * @public
 * @deprecated Import from `@backstage/plugin-home-react` instead
 */
export type ComponentParts = homeReactComponentParts;
/**
 * @public
 * @deprecated Import from `@backstage/plugin-home-react` instead
 */
export type ComponentRenderer = homeReactComponentRenderer;
/**
 * @public
 * @deprecated Import from `@backstage/plugin-home-react` instead
 */
export type RendererProps = homeReactRendererProps;
/**
 * @public
 * @deprecated Import from `@backstage/plugin-home-react` instead
 */
export declare const SettingsModal: (props: {
    open: boolean;
    close: Function;
    componentName?: string;
    children: JSX.Element;
}) => import("react/jsx-runtime").JSX.Element;
