import { TemplateAction } from '@backstage/plugin-scaffolder-node';
import { ActionsService } from '@backstage/backend-plugin-api/alpha';
import { BackstageCredentials, LoggerService } from '@backstage/backend-plugin-api';
/**
 * Registry of all registered template actions.
 */
export declare class DefaultTemplateActionRegistry implements TemplateActionRegistry {
    private readonly actionsRegistry;
    private readonly logger;
    private readonly actions;
    constructor(actionsRegistry: ActionsService, logger: LoggerService);
    register(action: TemplateAction<any, any, any>): void;
    get(actionId: string, options: {
        credentials: BackstageCredentials;
    }): Promise<TemplateAction<any, any, any>>;
    list(options: {
        credentials: BackstageCredentials;
    }): Promise<Map<string, TemplateAction<any, any, any>>>;
}
