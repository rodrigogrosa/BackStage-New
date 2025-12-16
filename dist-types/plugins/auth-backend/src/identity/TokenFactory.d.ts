import { LoggerService } from '@backstage/backend-plugin-api';
import { BackstageSignInResult, TokenParams, tokenTypes } from '@backstage/plugin-auth-node';
import { AnyJWK, KeyStore, TokenIssuer } from './types';
import { JsonValue } from '@backstage/types';
/**
 * The payload contents of a valid Backstage JWT token
 */
export interface BackstageTokenPayload {
    /**
     * The issuer of the token, currently the discovery URL of the auth backend
     */
    iss: string;
    /**
     * The entity ref of the user
     */
    sub: string;
    /**
     * The entity refs that the user claims ownership through
     */
    ent: string[];
    /**
     * A hard coded audience string
     */
    aud: typeof tokenTypes.user.audClaim;
    /**
     * Standard expiry in epoch seconds
     */
    exp: number;
    /**
     * Standard issue time in epoch seconds
     */
    iat: number;
    /**
     * A separate user identity proof that the auth service can convert to a limited user token
     */
    uip: string;
    /**
     * Any other custom claims that the adopter may have added
     */
    [claim: string]: JsonValue;
}
type Options = {
    logger: LoggerService;
    /** Value of the issuer claim in issued tokens */
    issuer: string;
    /** Key store used for storing signing keys */
    keyStore: KeyStore;
    /** Expiration time of signing keys in seconds */
    keyDurationSeconds: number;
    /** JWS "alg" (Algorithm) Header Parameter value. Defaults to ES256.
     * Must match one of the algorithms defined for IdentityClient.
     * When setting a different algorithm, check if the `key` field
     * of the `signing_keys` table can fit the length of the generated keys.
     * If not, add a knex migration file in the migrations folder.
     * More info on supported algorithms: https://github.com/panva/jose */
    algorithm?: string;
    /**
     * A list of claims to omit from issued tokens and only store in the user info database
     */
    omitClaimsFromToken?: string[];
};
/**
 * A token issuer that is able to issue tokens in a distributed system
 * backed by a single database. Tokens are issued using lazily generated
 * signing keys, where each running instance of the auth service uses its own
 * signing key.
 *
 * The public parts of the keys are all stored in the shared key storage,
 * and any of the instances of the auth service will return the full list
 * of public keys that are currently in storage.
 *
 * Signing keys are automatically rotated at the same interval as the token
 * duration. Expired keys are kept in storage until there are no valid tokens
 * in circulation that could have been signed by that key.
 */
export declare class TokenFactory implements TokenIssuer {
    private readonly issuer;
    private readonly logger;
    private readonly keyStore;
    private readonly keyDurationSeconds;
    private readonly algorithm;
    private readonly omitClaimsFromToken?;
    private keyExpiry?;
    private privateKeyPromise?;
    constructor(options: Options);
    issueToken(params: TokenParams & {
        claims: {
            ent: string[];
        };
    }): Promise<BackstageSignInResult>;
    listPublicKeys(): Promise<{
        keys: AnyJWK[];
    }>;
    private getKey;
}
export {};
