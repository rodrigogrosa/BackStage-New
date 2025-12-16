/**
 * @public
 */
export type AuthConnectorCreateSessionOptions = {
    scopes: Set<string>;
    instantPopup?: boolean;
};
/**
 * @public
 */
export type AuthConnectorRefreshSessionOptions = {
    scopes: Set<string>;
};
/**
 * An AuthConnector is responsible for realizing auth session actions
 * by for example communicating with a backend or interacting with the user.
 *
 * @public
 */
export type AuthConnector<AuthSession> = {
    createSession(options: AuthConnectorCreateSessionOptions): Promise<AuthSession>;
    refreshSession(options?: AuthConnectorRefreshSessionOptions): Promise<AuthSession>;
    removeSession(): Promise<void>;
};
/**
 * Options for login popup
 * @public
 */
export type PopupOptions = {
    size?: {
        width: number;
        height: number;
        fullscreen?: never;
    } | {
        width?: never;
        height?: never;
        fullscreen: boolean;
    };
};
