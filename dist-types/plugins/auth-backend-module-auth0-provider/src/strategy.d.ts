import Auth0InternalStrategy from 'passport-auth0';
import type { StateStore } from 'passport-oauth2';
/** @public */
export interface Auth0StrategyOptionsWithRequest {
    clientID: string;
    clientSecret: string;
    callbackURL: string;
    domain: string;
    passReqToCallback: true;
    store: StateStore;
}
/** @public */
export declare class Auth0Strategy extends Auth0InternalStrategy {
    constructor(options: Auth0StrategyOptionsWithRequest, verify: Auth0InternalStrategy.VerifyFunction);
}
