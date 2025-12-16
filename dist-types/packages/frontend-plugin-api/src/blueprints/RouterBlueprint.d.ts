import { ReactNode } from 'react';
/** @public */
export declare const RouterBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "app-router-component";
    params: {
        /** @deprecated use the `component` parameter instead */
        Component?: [error: "Use the `component` parameter instead"];
        component: (props: {
            children: ReactNode;
        }) => JSX.Element | null;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<(props: {
        children: ReactNode;
    }) => JSX.Element | null, "app.router.wrapper", {}>;
    inputs: {};
    config: {};
    configInput: {};
    dataRefs: {
        component: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<(props: {
            children: ReactNode;
        }) => JSX.Element | null, "app.router.wrapper", {}>;
    };
}>;
