import { JWTVerifyGetKey } from 'jose';
import { AccessRestrictionsMap } from './types';
type JWKSTokenContext = {
    algorithms?: string[];
    audiences?: string[];
    issuers?: string[];
    subjectPrefix?: string;
    url: URL;
    jwks: JWTVerifyGetKey;
    allAccessRestrictions?: AccessRestrictionsMap;
};
export declare const jwksTokenHandler: import("./types").ExternalTokenHandler<JWKSTokenContext>;
export {};
