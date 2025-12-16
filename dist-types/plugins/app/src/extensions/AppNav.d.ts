import { IconComponent, RouteRef, NavContentComponent } from '@backstage/frontend-plugin-api';
export declare const AppNav: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}>;
    inputs: {
        items: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<{
            title: string;
            icon: IconComponent;
            routeRef: RouteRef<undefined>;
        }, "core.nav-item.target", {}>, {
            singleton: false;
            optional: false;
        }>;
        content: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<NavContentComponent, "core.nav-content.component", {}>, {
            singleton: true;
            optional: true;
        }>;
    };
    params: never;
    kind: undefined;
    name: "nav";
}>;
