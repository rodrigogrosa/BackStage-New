import { AnyJWK, TokenIssuer } from './types';
import { LoggerService } from '@backstage/backend-plugin-api';
import { StaticKeyStore } from './StaticKeyStore';
import { BackstageSignInResult, TokenParams } from '@backstage/plugin-auth-node';
export type Config = {
    publicKeyFile: string;
    privateKeyFile: string;
    keyId: string;
    algorithm?: string;
};
export type Options = {
    logger: LoggerService;
    /** Value of the issuer claim in issued tokens */
    issuer: string;
    /** Expiration time of the JWT in seconds */
    sessionExpirationSeconds: number;
    /**
     * A list of claims to omit from issued tokens and only store in the user info database
     */
    omitClaimsFromToken?: string[];
};
/**
 * A token issuer that issues tokens from predefined
 * public/private key pair stored in the static key store.
 */
export declare class StaticTokenIssuer implements TokenIssuer {
    private readonly issuer;
    private readonly logger;
    private readonly keyStore;
    private readonly sessionExpirationSeconds;
    private readonly omitClaimsFromToken?;
    constructor(options: Options, keyStore: StaticKeyStore);
    issueToken(params: TokenParams & {
        claims: {
            ent: string[];
        };
    }): Promise<BackstageSignInResult>;
    private getSigningKey;
    listPublicKeys(): Promise<{
        keys: AnyJWK[];
    }>;
}
