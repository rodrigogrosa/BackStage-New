import { SwappableComponentRef } from '../components';
export declare const componentDataRef: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<{
    ref: SwappableComponentRef;
    loader: (() => (props: {}) => JSX.Element | null) | (() => Promise<(props: {}) => JSX.Element | null>);
}, "core.swappableComponent", {}>;
/**
 * Blueprint for creating swappable components from a SwappableComponentRef and a loader
 *
 * @public
 */
export declare const SwappableComponentBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "component";
    params: <Ref extends SwappableComponentRef<any>>(params: {
        component: Ref extends SwappableComponentRef<any, infer IExternalComponentProps> ? {
            ref: Ref;
        } & ((props: IExternalComponentProps) => JSX.Element | null) : never;
        loader: Ref extends SwappableComponentRef<infer IInnerComponentProps, any> ? (() => (props: IInnerComponentProps) => JSX.Element | null) | (() => Promise<(props: IInnerComponentProps) => JSX.Element | null>) : never;
    }) => import("@backstage/frontend-plugin-api").ExtensionBlueprintParams<{
        component: Ref extends SwappableComponentRef<any, infer IExternalComponentProps> ? {
            ref: Ref;
        } & ((props: IExternalComponentProps) => JSX.Element | null) : never;
        loader: Ref extends SwappableComponentRef<infer IInnerComponentProps, any> ? (() => (props: IInnerComponentProps) => JSX.Element | null) | (() => Promise<(props: IInnerComponentProps) => JSX.Element | null>) : never;
    }>;
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<{
        ref: SwappableComponentRef;
        loader: (() => (props: {}) => JSX.Element | null) | (() => Promise<(props: {}) => JSX.Element | null>);
    }, "core.swappableComponent", {}>;
    inputs: {};
    config: {};
    configInput: {};
    dataRefs: {
        component: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<{
            ref: SwappableComponentRef;
            loader: (() => (props: {}) => JSX.Element | null) | (() => Promise<(props: {}) => JSX.Element | null>);
        }, "core.swappableComponent", {}>;
    };
}>;
