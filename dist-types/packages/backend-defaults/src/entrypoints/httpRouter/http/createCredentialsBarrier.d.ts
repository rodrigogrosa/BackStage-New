import { HttpAuthService, HttpRouterServiceAuthPolicy, RootConfigService } from '@backstage/backend-plugin-api';
import { RequestHandler } from 'express';
export declare function createPathPolicyPredicate(policyPath: string): (path: string) => boolean;
/**
 * @public
 */
export declare function createCredentialsBarrier(options: {
    httpAuth: HttpAuthService;
    config: RootConfigService;
}): {
    middleware: RequestHandler;
    addAuthPolicy: (policy: HttpRouterServiceAuthPolicy) => void;
};
