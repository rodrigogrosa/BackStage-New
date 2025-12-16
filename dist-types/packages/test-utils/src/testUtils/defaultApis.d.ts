import { AlertApiForwarder, NoOpAnalyticsApi, ErrorAlerter, OAuthRequestManager, WebStorage, UrlPatternDiscovery } from '@backstage/core-app-api';
export declare const defaultApis: (import("@backstage/frontend-plugin-api").ApiFactory<import("@backstage/frontend-plugin-api").DiscoveryApi, UrlPatternDiscovery, {
    configApi: import("@backstage/config").Config;
}> | import("@backstage/frontend-plugin-api").ApiFactory<import("@backstage/frontend-plugin-api").AlertApi, AlertApiForwarder, {}> | import("@backstage/frontend-plugin-api").ApiFactory<import("@backstage/core-plugin-api").AnalyticsApi, NoOpAnalyticsApi, {}> | import("@backstage/frontend-plugin-api").ApiFactory<import("@backstage/frontend-plugin-api").ErrorApi, ErrorAlerter, {
    alertApi: import("@backstage/frontend-plugin-api").AlertApi;
}> | import("@backstage/frontend-plugin-api").ApiFactory<import("@backstage/frontend-plugin-api").StorageApi, WebStorage, {
    errorApi: import("@backstage/frontend-plugin-api").ErrorApi;
}> | import("@backstage/frontend-plugin-api").ApiFactory<import("@backstage/frontend-plugin-api").OAuthRequestApi, OAuthRequestManager, {}> | import("@backstage/frontend-plugin-api").ApiFactory<import("@backstage/frontend-plugin-api").OAuthApi & import("@backstage/frontend-plugin-api").ProfileInfoApi & import("@backstage/frontend-plugin-api").BackstageIdentityApi & import("@backstage/frontend-plugin-api").SessionApi, import("@backstage/frontend-plugin-api").OAuthApi & import("@backstage/frontend-plugin-api").ProfileInfoApi & import("@backstage/frontend-plugin-api").BackstageIdentityApi & import("@backstage/frontend-plugin-api").SessionApi, {
    discoveryApi: import("@backstage/frontend-plugin-api").DiscoveryApi;
    oauthRequestApi: import("@backstage/frontend-plugin-api").OAuthRequestApi;
    configApi: import("@backstage/config").Config;
}>)[];
