import { BackstageIdentityResponse, ProfileInfo } from '@backstage/core-plugin-api';
import { OAuthApiCreateOptions } from '../types.ts';
import { AuthConnector, PopupOptions } from '../../../../lib';
export type { PopupOptions } from '../../../../lib/AuthConnector';
/**
 * Session information for generic OAuth2 auth.
 *
 * @public
 */
export type OAuth2Session = {
    providerInfo: {
        idToken: string;
        accessToken: string;
        scopes: Set<string>;
        expiresAt?: Date;
    };
    profile: ProfileInfo;
    backstageIdentity?: BackstageIdentityResponse;
};
/**
 * OAuth2 create options.
 * @public
 */
export type OAuth2CreateOptions = OAuthApiCreateOptions & {
    scopeTransform?: (scopes: string[]) => string[];
    popupOptions?: PopupOptions;
};
/**
 * OAuth2 create options with custom auth connector.
 * @public
 */
export type OAuth2CreateOptionsWithAuthConnector = {
    scopeTransform?: (scopes: string[]) => string[];
    defaultScopes?: string[];
    authConnector: AuthConnector<OAuth2Session>;
};
