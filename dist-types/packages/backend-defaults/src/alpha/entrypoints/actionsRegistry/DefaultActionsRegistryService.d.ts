import { AuthService, HttpAuthService, LoggerService, PluginMetadataService } from '@backstage/backend-plugin-api';
import { Router } from 'express';
import { AnyZodObject } from 'zod';
import { ActionsRegistryActionOptions, ActionsRegistryService } from '@backstage/backend-plugin-api/alpha';
export declare class DefaultActionsRegistryService implements ActionsRegistryService {
    private actions;
    private readonly logger;
    private readonly httpAuth;
    private readonly auth;
    private readonly metadata;
    private constructor();
    static create({ httpAuth, logger, auth, metadata, }: {
        httpAuth: HttpAuthService;
        logger: LoggerService;
        auth: AuthService;
        metadata: PluginMetadataService;
    }): DefaultActionsRegistryService;
    createRouter(): Router;
    register<TInputSchema extends AnyZodObject, TOutputSchema extends AnyZodObject>(options: ActionsRegistryActionOptions<TInputSchema, TOutputSchema>): void;
}
