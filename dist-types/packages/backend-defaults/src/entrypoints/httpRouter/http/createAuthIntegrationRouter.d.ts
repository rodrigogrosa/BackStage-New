import { AuthService } from '@backstage/backend-plugin-api';
import express from 'express';
/**
 * @public
 */
export declare function createAuthIntegrationRouter(options: {
    auth: AuthService;
}): express.Router;
