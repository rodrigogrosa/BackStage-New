import { AwsAlbResult } from './types';
export declare const ALB_JWT_HEADER = "x-amzn-oidc-data";
export declare const ALB_ACCESS_TOKEN_HEADER = "x-amzn-oidc-accesstoken";
/** @public */
export declare const awsAlbAuthenticator: import("@backstage/plugin-auth-node").ProxyAuthenticator<{
    issuer: string;
    signer: string | undefined;
    getKey: (header: import("jose").JWTHeaderParameters) => Promise<import("crypto").KeyObject>;
}, AwsAlbResult, {
    accessToken: string;
    expiresInSeconds: number;
}>;
