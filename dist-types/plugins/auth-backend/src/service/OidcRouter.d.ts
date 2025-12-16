import { AuthService, HttpAuthService, LoggerService, RootConfigService } from '@backstage/backend-plugin-api';
import { TokenIssuer } from '../identity/types';
import { UserInfoDatabase } from '../database/UserInfoDatabase';
import { OidcDatabase } from '../database/OidcDatabase';
export declare class OidcRouter {
    private readonly oidc;
    private readonly logger;
    private readonly auth;
    private readonly appUrl;
    private readonly httpAuth;
    private readonly config;
    private constructor();
    static create(options: {
        auth: AuthService;
        tokenIssuer: TokenIssuer;
        baseUrl: string;
        appUrl: string;
        logger: LoggerService;
        userInfo: UserInfoDatabase;
        oidc: OidcDatabase;
        httpAuth: HttpAuthService;
        config: RootConfigService;
    }): OidcRouter;
    getRouter(): import("express").Router;
}
