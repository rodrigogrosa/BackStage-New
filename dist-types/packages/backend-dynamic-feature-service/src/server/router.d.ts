import { LoggerService, RootConfigService } from '@backstage/backend-plugin-api';
import express from 'express';
import { DynamicPluginProvider } from '../manager/types';
import { FrontendRemoteResolvers } from './frontendRemotesServer';
export declare function createRouter({ logger, config, dynamicPlugins, resolvers, }: {
    logger: LoggerService;
    config: RootConfigService;
    dynamicPlugins: DynamicPluginProvider;
    resolvers: FrontendRemoteResolvers;
}): Promise<express.Router>;
