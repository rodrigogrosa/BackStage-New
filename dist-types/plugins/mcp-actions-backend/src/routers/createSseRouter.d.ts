import { Router } from 'express';
import { McpService } from '../services/McpService';
import { HttpAuthService } from '@backstage/backend-plugin-api';
/**
 * Legacy SSE endpoint for older clients, hopefully will not be needed for much longer.
 */
export declare const createSseRouter: ({ mcpService, httpAuth, }: {
    mcpService: McpService;
    httpAuth: HttpAuthService;
}) => Router;
