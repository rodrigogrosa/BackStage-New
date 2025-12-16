import { Router } from 'express';
import { McpService } from '../services/McpService';
import { HttpAuthService, LoggerService } from '@backstage/backend-plugin-api';
export declare const createStreamableRouter: ({ mcpService, httpAuth, logger, }: {
    mcpService: McpService;
    logger: LoggerService;
    httpAuth: HttpAuthService;
}) => Router;
