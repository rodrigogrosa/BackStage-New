export declare const Progress: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "component";
    name: "core-progress";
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
export declare const NotFoundErrorPage: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "component";
    name: "core-not-found-error-page";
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
export declare const ErrorDisplay: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "component";
    name: "core-error-display";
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
