import { CacheService } from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
import express from 'express';
import { CloudflareAccessResult } from './types';
export declare class AuthHelper {
    static fromConfig(config: Config, options?: {
        cache?: CacheService;
    }): AuthHelper;
    private readonly teamName;
    private readonly serviceTokens;
    private readonly jwtHeaderName;
    private readonly authorizationCookieName;
    private readonly keySet;
    private readonly cache?;
    private constructor();
    authenticate(req: express.Request): Promise<CloudflareAccessResult>;
    private getIdentityProfile;
}
