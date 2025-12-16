import { AuthService, LoggerService } from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
import { AuthOwnershipResolver, AuthProviderFactory } from '@backstage/plugin-auth-node';
import { CatalogService } from '@backstage/plugin-catalog-node';
import express from 'express';
import { TokenIssuer } from '../identity/types';
import { UserInfoDatabase } from '../database/UserInfoDatabase';
export type ProviderFactories = {
    [s: string]: AuthProviderFactory;
};
export declare function bindProviderRouters(targetRouter: express.Router, options: {
    providers: ProviderFactories;
    appUrl: string;
    baseUrl: string;
    config: Config;
    logger: LoggerService;
    auth: AuthService;
    tokenIssuer: TokenIssuer;
    userInfo: UserInfoDatabase;
    ownershipResolver?: AuthOwnershipResolver;
    catalog: CatalogService;
}): void;
export declare function createOriginFilter(config: Config): (origin: string) => boolean;
