export declare const DefaultSignInPage: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "sign-in-page";
    name: undefined;
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").ComponentType<import("@backstage/frontend-plugin-api").SignInPageProps>, "core.sign-in-page.component", {}>;
    inputs: {};
    params: {
        loader: () => Promise<import("react").ComponentType<import("@backstage/frontend-plugin-api").SignInPageProps>>;
    };
}>;
