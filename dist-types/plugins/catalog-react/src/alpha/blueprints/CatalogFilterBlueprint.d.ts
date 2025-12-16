/**
 * Creates Catalog Filter Extensions
 * @alpha
 */
export declare const CatalogFilterBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "catalog-filter";
    params: {
        loader: () => Promise<JSX.Element>;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}>;
    inputs: {};
    config: {};
    configInput: {};
    dataRefs: never;
}>;
