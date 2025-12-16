import express from 'express';
import { HttpAuthService, LoggerService } from '@backstage/backend-plugin-api';
/**
 * Dependencies of the todo-list router
 */
export interface RouterOptions {
    logger: LoggerService;
    httpAuth: HttpAuthService;
}
/**
 * Creates an express.Router with some endpoints
 * for creating, editing and deleting todo items.
 *
 * @param options - the dependencies of the router
 * @returns an express.Router
 *
 */
export declare function createRouter(options: RouterOptions): Promise<express.Router>;
