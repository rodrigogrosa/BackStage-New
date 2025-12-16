import { RootConfigService, RootHealthService } from '@backstage/backend-plugin-api';
/**
 * @public
 */
export declare function createHealthRouter(options: {
    health: RootHealthService;
    config: RootConfigService;
}): import("express").Router;
