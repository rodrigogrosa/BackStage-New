import { IdentityApi, ProfileInfo, BackstageUserIdentity, ErrorApi, DiscoveryApi, FetchApi } from '@backstage/core-plugin-api';
type CompatibilityIdentityApi = IdentityApi & {
    getUserId?(): string;
    getIdToken?(): Promise<string | undefined>;
    getProfile?(): ProfileInfo;
};
/**
 * Implementation of the connection between the App-wide IdentityApi
 * and sign-in page.
 */
export declare class AppIdentityProxy implements IdentityApi {
    #private;
    private target?;
    private waitForTarget;
    private resolveTarget;
    private signOutTargetUrl;
    constructor();
    setTarget(identityApi: CompatibilityIdentityApi, targetOptions: {
        signOutTargetUrl: string;
    }): void;
    getUserId(): string;
    getProfile(): ProfileInfo;
    getProfileInfo(): Promise<ProfileInfo>;
    getBackstageIdentity(): Promise<BackstageUserIdentity>;
    getCredentials(): Promise<{
        token?: string | undefined;
    }>;
    getIdToken(): Promise<string | undefined>;
    signOut(): Promise<void>;
    enableCookieAuth(ctx: {
        errorApi: ErrorApi;
        fetchApi: FetchApi;
        discoveryApi: DiscoveryApi;
    }): void;
}
export {};
