import { AuthService, BackstageCredentials, DiscoveryService, LoggerService, RootConfigService } from '@backstage/backend-plugin-api';
import { JsonObject } from '@backstage/types';
import { ActionsService, ActionsServiceAction } from '@backstage/backend-plugin-api/alpha';
export declare class DefaultActionsService implements ActionsService {
    private readonly discovery;
    private readonly config;
    private readonly logger;
    private readonly auth;
    private constructor();
    static create({ discovery, config, logger, auth, }: {
        discovery: DiscoveryService;
        config: RootConfigService;
        logger: LoggerService;
        auth: AuthService;
    }): DefaultActionsService;
    list({ credentials }: {
        credentials: BackstageCredentials;
    }): Promise<{
        actions: ActionsServiceAction[];
    }>;
    invoke(opts: {
        id: string;
        input?: JsonObject;
        credentials: BackstageCredentials;
    }): Promise<{
        output: any;
    }>;
    private makeRequest;
    private pluginIdFromActionId;
}
