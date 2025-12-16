declare const _default: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "component";
    name: "not-found-error-page";
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<{
        ref: import("@backstage/frontend-plugin-api").SwappableComponentRef;
        loader: (() => (props: {}) => JSX.Element | null) | (() => Promise<(props: {}) => JSX.Element | null>);
    }, "core.swappableComponent", {}>;
    inputs: {};
    params: <Ref extends import("@backstage/frontend-plugin-api").SwappableComponentRef<any>>(params: {
        component: Ref extends import("@backstage/frontend-plugin-api").SwappableComponentRef<any, infer IExternalComponentProps> ? {
            ref: Ref;
        } & ((props: IExternalComponentProps) => JSX.Element | null) : never;
        loader: Ref extends import("@backstage/frontend-plugin-api").SwappableComponentRef<infer IInnerComponentProps, any> ? (() => (props: IInnerComponentProps) => JSX.Element | null) | (() => Promise<(props: IInnerComponentProps) => JSX.Element | null>) : never;
    }) => import("@backstage/frontend-plugin-api").ExtensionBlueprintParams<{
        component: Ref extends import("@backstage/frontend-plugin-api").SwappableComponentRef<any, infer IExternalComponentProps> ? {
            ref: Ref;
        } & ((props: IExternalComponentProps) => JSX.Element | null) : never;
        loader: Ref extends import("@backstage/frontend-plugin-api").SwappableComponentRef<infer IInnerComponentProps, any> ? (() => (props: IInnerComponentProps) => JSX.Element | null) | (() => Promise<(props: IInnerComponentProps) => JSX.Element | null>) : never;
    }>;
}>;
export default _default;
