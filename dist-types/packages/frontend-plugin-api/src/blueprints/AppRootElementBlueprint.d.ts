/**
 * Creates extensions that render a React element at the app root, outside of
 * the app layout. This is useful for example for shared popups and similar.
 *
 * @public
 */
export declare const AppRootElementBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "app-root-element";
    params: {
        element: JSX.Element;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}>;
    inputs: {};
    config: {};
    configInput: {};
    dataRefs: never;
}>;
