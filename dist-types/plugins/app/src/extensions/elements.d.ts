export declare const oauthRequestDialogAppRootElement: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "app-root-element";
    name: "oauth-request-dialog";
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}>;
    inputs: {};
    params: {
        element: JSX.Element;
    };
}>;
export declare const alertDisplayAppRootElement: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    config: {
        transientTimeoutMs: number;
        anchorOrigin: {
            vertical: "top" | "bottom";
            horizontal: "center" | "left" | "right";
        };
    };
    configInput: {
        anchorOrigin?: {
            vertical?: "top" | "bottom" | undefined;
            horizontal?: "center" | "left" | "right" | undefined;
        } | undefined;
        transientTimeoutMs?: number | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}>;
    inputs: {};
    kind: "app-root-element";
    name: "alert-display";
    params: {
        element: JSX.Element;
    };
}>;
