import { AuthService, HttpAuthService } from '@backstage/backend-plugin-api';
/**
 * @public
 * Creates a middleware that can be used to refresh the cookie for the user.
 */
export declare function createCookieAuthRefreshMiddleware(options: {
    auth: AuthService;
    httpAuth: HttpAuthService;
}): import("express").Router;
