import express from 'express';
import { AuthService, DatabaseService, DiscoveryService, HttpAuthService, LoggerService, RootConfigService } from '@backstage/backend-plugin-api';
import { AuthOwnershipResolver } from '@backstage/plugin-auth-node';
import { CatalogService } from '@backstage/plugin-catalog-node';
import { ProviderFactories } from '../providers/router';
interface RouterOptions {
    logger: LoggerService;
    database: DatabaseService;
    config: RootConfigService;
    discovery: DiscoveryService;
    auth: AuthService;
    tokenFactoryAlgorithm?: string;
    providerFactories?: ProviderFactories;
    catalog: CatalogService;
    ownershipResolver?: AuthOwnershipResolver;
    httpAuth: HttpAuthService;
}
export declare function createRouter(options: RouterOptions): Promise<express.Router>;
export {};
