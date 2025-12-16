export declare const catalogSearchResultListItem: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "search-result-list-item";
    name: undefined;
    config: {
        noTrack: boolean;
    };
    configInput: {
        noTrack?: boolean | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<{
        predicate?: import("@backstage/plugin-search-react/alpha").SearchResultItemExtensionPredicate;
        component: import("@backstage/plugin-search-react/alpha").SearchResultItemExtensionComponent;
        icon?: import("react").JSX.Element;
    }, "search.search-result-list-item.item", {}>;
    inputs: {};
    params: import("@backstage/plugin-search-react/alpha").SearchResultListItemBlueprintParams;
}>;
declare const _default: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "search-result-list-item";
    name: undefined;
    config: {
        noTrack: boolean;
    };
    configInput: {
        noTrack?: boolean | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<{
        predicate?: import("@backstage/plugin-search-react/alpha").SearchResultItemExtensionPredicate;
        component: import("@backstage/plugin-search-react/alpha").SearchResultItemExtensionComponent;
        icon?: import("react").JSX.Element;
    }, "search.search-result-list-item.item", {}>;
    inputs: {};
    params: import("@backstage/plugin-search-react/alpha").SearchResultListItemBlueprintParams;
}>[];
export default _default;
