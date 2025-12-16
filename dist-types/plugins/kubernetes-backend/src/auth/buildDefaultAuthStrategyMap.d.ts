import { LoggerService, RootConfigService } from '@backstage/backend-plugin-api';
import { AuthenticationStrategy } from '@backstage/plugin-kubernetes-node';
export declare const buildDefaultAuthStrategyMap: ({ logger, config, }: {
    logger: LoggerService;
    config: RootConfigService;
}) => Map<string, AuthenticationStrategy>;
