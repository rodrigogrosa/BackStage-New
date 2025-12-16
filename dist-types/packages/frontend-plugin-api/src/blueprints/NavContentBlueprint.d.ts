import { IconComponent, RouteRef } from '@backstage/frontend-plugin-api';
/**
 * The props for the {@link NavContentComponent}.
 *
 * @public
 */
export interface NavContentComponentProps {
    /**
     * The nav items available to the component. These are all the items created
     * with the {@link NavItemBlueprint} in the app.
     *
     * In addition to the original properties from the nav items, these also
     * include a resolved route path as `to`, and duplicated `title` as `text` to
     * simplify rendering.
     */
    items: Array<{
        icon: IconComponent;
        title: string;
        routeRef: RouteRef<undefined>;
        to: string;
        text: string;
    }>;
}
/**
 * A component that renders the nav bar content, to be passed to the {@link NavContentBlueprint}.
 *
 * @public
 */
export type NavContentComponent = (props: NavContentComponentProps) => JSX.Element | null;
/**
 * Creates an extension that replaces the entire nav bar with your own component.
 *
 * @public
 */
export declare const NavContentBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "nav-content";
    params: {
        component: NavContentComponent;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<NavContentComponent, "core.nav-content.component", {}>;
    inputs: {};
    config: {};
    configInput: {};
    dataRefs: {
        component: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<NavContentComponent, "core.nav-content.component", {}>;
    };
}>;
