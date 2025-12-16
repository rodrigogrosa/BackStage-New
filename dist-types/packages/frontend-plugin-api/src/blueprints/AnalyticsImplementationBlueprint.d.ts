import { AnalyticsImplementation, TypesToApiRefs } from '../apis';
/** @public */
export type AnalyticsImplementationFactory<Deps extends {
    [name in string]: unknown;
} = {}> = {
    deps: TypesToApiRefs<Deps>;
    factory(deps: Deps): AnalyticsImplementation;
};
/**
 * Creates analytics implementations.
 *
 * @public
 */
export declare const AnalyticsImplementationBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "analytics";
    params: <TDeps extends { [name in string]: unknown; }>(params: AnalyticsImplementationFactory<TDeps>) => import("@backstage/frontend-plugin-api").ExtensionBlueprintParams<AnalyticsImplementationFactory<{}>>;
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<AnalyticsImplementationFactory<{}>, "core.analytics.factory", {}>;
    inputs: {};
    config: {};
    configInput: {};
    dataRefs: {
        factory: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<AnalyticsImplementationFactory<{}>, "core.analytics.factory", {}>;
    };
}>;
