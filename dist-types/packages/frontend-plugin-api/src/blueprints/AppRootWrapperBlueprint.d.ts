import { ReactNode } from 'react';
/**
 * Creates a extensions that render a React wrapper at the app root, enclosing
 * the app layout. This is useful for example for adding global React contexts
 * and similar.
 *
 * @public
 */
export declare const AppRootWrapperBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "app-root-wrapper";
    params: {
        /** @deprecated use the `component` parameter instead */
        Component?: [error: "Use the `component` parameter instead"];
        component: (props: {
            children: ReactNode;
        }) => JSX.Element | null;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<(props: {
        children: ReactNode;
    }) => JSX.Element | null, "app.root.wrapper", {}>;
    inputs: {};
    config: {};
    configInput: {};
    dataRefs: {
        component: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<(props: {
            children: ReactNode;
        }) => JSX.Element | null, "app.root.wrapper", {}>;
    };
}>;
