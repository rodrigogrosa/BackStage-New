import { IconComponent } from '../icons/types';
import { RouteRef } from '../routing';
/**
 * Creates extensions that make up the items of the nav bar.
 *
 * @public
 */
export declare const NavItemBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "nav-item";
    params: {
        title: string;
        icon: IconComponent;
        routeRef: RouteRef<undefined>;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<{
        title: string;
        icon: IconComponent;
        routeRef: RouteRef<undefined>;
    }, "core.nav-item.target", {}>;
    inputs: {};
    config: {};
    configInput: {};
    dataRefs: {
        target: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<{
            title: string;
            icon: IconComponent;
            routeRef: RouteRef<undefined>;
        }, "core.nav-item.target", {}>;
    };
}>;
