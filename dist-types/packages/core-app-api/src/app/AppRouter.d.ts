import { ReactNode } from 'react';
import { ConfigApi } from '@backstage/core-plugin-api';
/**
 * Get the app base path from the configured app baseUrl.
 *
 * The returned path does not have a trailing slash.
 */
export declare function getBasePath(configApi: ConfigApi): string;
/**
 * Props for the {@link AppRouter} component.
 * @public
 */
export interface AppRouterProps {
    children?: ReactNode;
}
/**
 * App router and sign-in page wrapper.
 *
 * @public
 * @remarks
 *
 * The AppRouter provides the routing context and renders the sign-in page.
 * Until the user has successfully signed in, this component will render
 * the sign-in page. Once the user has signed-in, it will instead render
 * the app, while providing routing and route tracking for the app.
 */
export declare function AppRouter(props: AppRouterProps): import("react/jsx-runtime").JSX.Element;
