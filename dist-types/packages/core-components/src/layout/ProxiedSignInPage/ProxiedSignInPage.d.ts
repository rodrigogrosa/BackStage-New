import { SignInPageProps } from '@backstage/core-plugin-api';
import { ComponentType } from 'react';
/**
 * Props for {@link ProxiedSignInPage}.
 *
 * @public
 */
export type ProxiedSignInPageProps = SignInPageProps & {
    /**
     * The provider to use, e.g. "gcpIap" or "awsalb". This must correspond to
     * a properly configured auth provider ID in the auth backend.
     */
    provider: string;
    /**
     * Optional headers which are passed along with the request to the
     * underlying provider
     */
    headers?: HeadersInit | (() => HeadersInit) | (() => Promise<HeadersInit>);
    /**
     * Error component to be rendered instead of the default error panel in case
     * sign in fails.
     */
    ErrorComponent?: ComponentType<{
        error?: Error;
    }>;
};
/**
 * A sign-in page that has no user interface of its own. Instead, it relies on
 * sign-in being performed by a reverse authenticating proxy that Backstage is
 * deployed behind, and leverages its session handling.
 *
 * @remarks
 *
 * This sign-in page is useful when you are using products such as Google
 * Identity-Aware Proxy or AWS Application Load Balancer or similar, to front
 * your Backstage installation. This sign-in page implementation will silently
 * and regularly punch through the proxy to the auth backend to refresh your
 * frontend session information, without requiring user interaction.
 *
 * @public
 */
export declare const ProxiedSignInPage: (props: ProxiedSignInPageProps) => import("react/jsx-runtime").JSX.Element | null;
