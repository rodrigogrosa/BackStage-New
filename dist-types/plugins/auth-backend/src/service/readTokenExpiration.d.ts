import { RootConfigService } from '@backstage/backend-plugin-api';
export declare function readBackstageTokenExpiration(config: RootConfigService): number;
export declare function readDcrTokenExpiration(config: RootConfigService): number;
export declare function readTokenExpiration(config: RootConfigService, options: {
    configKey: string;
    maxExpiration?: number;
    minExpiration?: number;
    defaultExpiration?: number;
}): number;
