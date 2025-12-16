import { ExtensionDefinition, FrontendFeature } from '@backstage/frontend-plugin-api';
import { JsonObject } from '@backstage/types';
/**
 * Options for `renderTestApp`.
 *
 * @public
 */
export type RenderTestAppOptions = {
    /**
     * Additional configuration passed to the app when rendering elements inside it.
     */
    config?: JsonObject;
    /**
     * Additional extensions to add to the test app.
     */
    extensions?: ExtensionDefinition<any>[];
    /**
     * Additional features to add to the test app.
     */
    features?: FrontendFeature[];
    /**
     * Initial route entries to use for the router.
     */
    initialRouteEntries?: string[];
};
/**
 * Renders the provided extensions inside a Backstage app, returning the same
 * utilities as `@testing-library/react` `render` function.
 *
 * @public
 */
export declare function renderTestApp(options: RenderTestAppOptions): import("@testing-library/react").RenderResult<typeof import("@testing-library/dom/types/queries"), HTMLElement, HTMLElement>;
