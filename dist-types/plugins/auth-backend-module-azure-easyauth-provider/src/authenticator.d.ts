import { AzureEasyAuthResult } from './types';
export declare const ID_TOKEN_HEADER = "x-ms-token-aad-id-token";
export declare const ACCESS_TOKEN_HEADER = "x-ms-token-aad-access-token";
/** @public */
export declare const azureEasyAuthAuthenticator: import("@backstage/plugin-auth-node").ProxyAuthenticator<void, AzureEasyAuthResult, {
    accessToken: string | undefined;
}>;
