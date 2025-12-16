import { AuthProviderInfo, ConfigApi, DiscoveryApi, OAuthRequestApi } from '@backstage/core-plugin-api';
import { AuthConnector, AuthConnectorCreateSessionOptions, PopupOptions, AuthConnectorRefreshSessionOptions } from './types';
type Options<AuthSession> = {
    /**
     * DiscoveryApi instance used to locate the auth backend endpoint.
     */
    discoveryApi: DiscoveryApi;
    /**
     * Environment hint passed on to auth backend, for example 'production' or 'development'
     */
    environment: string;
    /**
     * Information about the auth provider to be shown to the user.
     * The ID Must match the backend auth plugin configuration, for example 'google'.
     */
    provider: AuthProviderInfo;
    /**
     * API used to instantiate an auth requester.
     */
    oauthRequestApi: OAuthRequestApi;
    /**
     * Function used to join together a set of scopes, defaults to joining with a space character.
     */
    joinScopes?: (scopes: Set<string>) => string;
    /**
     * Function used to transform an auth response into the session type.
     */
    sessionTransform?(response: any): AuthSession | Promise<AuthSession>;
    /**
     * ConfigApi instance used to configure authentication flow of pop-up or redirect.
     */
    configApi?: ConfigApi;
    /**
     * Options used to configure auth popup
     */
    popupOptions?: PopupOptions;
};
/**
 * DefaultAuthConnector is the default auth connector in Backstage. It talks to the
 * backend auth plugin through the standardized API, and requests user permission
 * via the OAuthRequestApi.
 */
export declare class DefaultAuthConnector<AuthSession> implements AuthConnector<AuthSession> {
    private readonly discoveryApi;
    private readonly environment;
    private readonly provider;
    private readonly joinScopesFunc;
    private readonly authRequester;
    private readonly sessionTransform;
    private readonly enableExperimentalRedirectFlow;
    private readonly popupOptions;
    constructor(options: Options<AuthSession>);
    createSession(options: AuthConnectorCreateSessionOptions): Promise<AuthSession>;
    refreshSession(options?: AuthConnectorRefreshSessionOptions): Promise<any>;
    removeSession(): Promise<void>;
    private showPopup;
    private executeRedirect;
    private buildUrl;
    private buildQueryString;
}
export {};
