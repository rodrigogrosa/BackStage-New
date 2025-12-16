import { Entity } from '@backstage/catalog-model';
import { AuthService, LoggerService } from '@backstage/backend-plugin-api';
import { CatalogService } from '@backstage/plugin-catalog-node';
import { TokenIssuer } from '../../identity/types';
import { AuthOwnershipResolver, AuthResolverCatalogUserQuery, AuthResolverContext, TokenParams } from '@backstage/plugin-auth-node';
import { CatalogIdentityClient } from '../catalog/CatalogIdentityClient';
import { UserInfoDatabase } from '../../database/UserInfoDatabase';
export declare class CatalogAuthResolverContext implements AuthResolverContext {
    static create(options: {
        logger: LoggerService;
        catalog: CatalogService;
        tokenIssuer: TokenIssuer;
        auth: AuthService;
        ownershipResolver?: AuthOwnershipResolver;
        userInfo: UserInfoDatabase;
    }): CatalogAuthResolverContext;
    readonly logger: LoggerService;
    readonly tokenIssuer: TokenIssuer;
    readonly catalogIdentityClient: CatalogIdentityClient;
    private readonly catalog;
    private readonly auth;
    private readonly userInfo;
    private readonly ownershipResolver?;
    private constructor();
    issueToken(params: TokenParams): Promise<{
        token: string;
        identity?: import("@backstage/plugin-auth-node").BackstageUserIdentity;
    }>;
    findCatalogUser(query: AuthResolverCatalogUserQuery): Promise<{
        entity: Entity;
    }>;
    signInWithCatalogUser(query: AuthResolverCatalogUserQuery, options?: {
        dangerousEntityRefFallback?: {
            entityRef: string | {
                kind?: string;
                namespace?: string;
                name: string;
            };
        };
    }): Promise<{
        token: string;
        identity?: import("@backstage/plugin-auth-node").BackstageUserIdentity;
    }>;
    resolveOwnershipEntityRefs(entity: Entity): Promise<{
        ownershipEntityRefs: string[];
    }>;
}
