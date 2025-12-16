import { BackstageIdentityResponse, bitbucketServerAuthApiRef, ProfileInfo } from '@backstage/core-plugin-api';
import { OAuthApiCreateOptions } from '../types';
export type BitbucketServerAuthResponse = {
    providerInfo: {
        accessToken: string;
        scope: string;
        expiresInSeconds: number;
    };
    profile: ProfileInfo;
    backstageIdentity: BackstageIdentityResponse;
};
/**
 * Implements the OAuth flow to Bitbucket Server.
 * @public
 */
export default class BitbucketServerAuth {
    static create(options: OAuthApiCreateOptions): typeof bitbucketServerAuthApiRef.T;
}
