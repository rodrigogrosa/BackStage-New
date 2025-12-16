import { AlertApiForwarder, NoOpAnalyticsApi, ErrorAlerter, OAuthRequestManager, WebStorage, FrontendHostDiscovery } from '@backstage/core-app-api';
import { IdentityPermissionApi } from '@backstage/plugin-permission-react';
export declare const apis: (import("@backstage/frontend-plugin-api").ApiFactory<import("@backstage/frontend-plugin-api").DiscoveryApi, FrontendHostDiscovery, {
    configApi: import("@backstage/config").Config;
}> | import("@backstage/frontend-plugin-api").ApiFactory<import("@backstage/frontend-plugin-api").AlertApi, AlertApiForwarder, {
    [x: string]: unknown;
}> | import("@backstage/frontend-plugin-api").ApiFactory<import("@backstage/core-plugin-api").AnalyticsApi, NoOpAnalyticsApi, {
    [x: string]: unknown;
}> | import("@backstage/frontend-plugin-api").ApiFactory<import("@backstage/frontend-plugin-api").ErrorApi, ErrorAlerter, {
    alertApi: import("@backstage/frontend-plugin-api").AlertApi;
}> | import("@backstage/frontend-plugin-api").ApiFactory<import("@backstage/frontend-plugin-api").StorageApi, WebStorage, {
    errorApi: import("@backstage/frontend-plugin-api").ErrorApi;
}> | import("@backstage/frontend-plugin-api").ApiFactory<import("@backstage/frontend-plugin-api").FetchApi, import("@backstage/frontend-plugin-api").FetchApi, {
    configApi: import("@backstage/config").Config;
    identityApi: import("@backstage/frontend-plugin-api").IdentityApi;
    discoveryApi: import("@backstage/frontend-plugin-api").DiscoveryApi;
}> | import("@backstage/frontend-plugin-api").ApiFactory<import("@backstage/frontend-plugin-api").OAuthRequestApi, OAuthRequestManager, {
    [x: string]: unknown;
}> | import("@backstage/frontend-plugin-api").ApiFactory<import("@backstage/frontend-plugin-api").OAuthApi & import("@backstage/frontend-plugin-api").ProfileInfoApi & import("@backstage/frontend-plugin-api").BackstageIdentityApi & import("@backstage/frontend-plugin-api").SessionApi, import("@backstage/frontend-plugin-api").OAuthApi & import("@backstage/frontend-plugin-api").ProfileInfoApi & import("@backstage/frontend-plugin-api").BackstageIdentityApi & import("@backstage/frontend-plugin-api").SessionApi, {
    discoveryApi: import("@backstage/frontend-plugin-api").DiscoveryApi;
    oauthRequestApi: import("@backstage/frontend-plugin-api").OAuthRequestApi;
    configApi: import("@backstage/config").Config;
}> | import("@backstage/frontend-plugin-api").ApiFactory<import("@backstage/plugin-permission-react").PermissionApi, IdentityPermissionApi, {
    discovery: import("@backstage/frontend-plugin-api").DiscoveryApi;
    identity: import("@backstage/frontend-plugin-api").IdentityApi;
    config: import("@backstage/config").Config;
}>)[];
