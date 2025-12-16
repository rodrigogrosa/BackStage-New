import { BackstageSignInResult, TokenParams } from '@backstage/plugin-auth-node';
import { LoggerService } from '@backstage/backend-plugin-api';
import { JWK } from 'jose';
export declare function issueUserToken({ issuer, key, keyDurationSeconds, logger, omitClaimsFromToken, params, }: {
    issuer: string;
    key: JWK;
    keyDurationSeconds: number;
    logger: LoggerService;
    omitClaimsFromToken?: string[];
    params: TokenParams & {
        claims: {
            ent: string[];
        };
    };
}): Promise<BackstageSignInResult>;
