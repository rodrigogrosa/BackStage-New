import express from 'express';
import { AuthService, DiscoveryService, LifecycleService, LoggerService, UserInfoService } from '@backstage/backend-plugin-api';
import { EventsService } from '@backstage/plugin-events-node';
import { Config } from '@backstage/config';
export interface RouterOptions {
    logger: LoggerService;
    events: EventsService;
    discovery: DiscoveryService;
    config: Config;
    lifecycle: LifecycleService;
    userInfo: UserInfoService;
    auth: AuthService;
}
export declare function createRouter(options: RouterOptions): Promise<express.Router>;
