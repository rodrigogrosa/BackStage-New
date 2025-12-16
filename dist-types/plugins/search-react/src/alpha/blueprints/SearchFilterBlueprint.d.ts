import { SearchFilterExtensionComponent } from './types';
/** @alpha */
export interface SearchFilterBlueprintParams {
    component: SearchFilterExtensionComponent;
}
/**
 * @alpha
 */
export declare const SearchFilterBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "search-filter";
    params: SearchFilterBlueprintParams;
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<{
        component: SearchFilterExtensionComponent;
    }, "search.filters.filter", {}>;
    inputs: {};
    config: {};
    configInput: {};
    dataRefs: {
        searchFilters: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<{
            component: SearchFilterExtensionComponent;
        }, "search.filters.filter", {}>;
    };
}>;
