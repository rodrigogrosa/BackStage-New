import { Config } from '@backstage/config';
import { PermissionEvaluator } from '@backstage/plugin-permission-common';
import express from 'express';
import { AuthService, DiscoveryService, HttpAuthService, LoggerService } from '@backstage/backend-plugin-api';
import { AuthenticationStrategy, KubernetesClustersSupplier, KubernetesFetcher, KubernetesObjectsProvider, KubernetesRouterFactory, KubernetesServiceLocator } from '@backstage/plugin-kubernetes-node';
import { CatalogService } from '@backstage/plugin-catalog-node';
export interface KubernetesEnvironment {
    logger: LoggerService;
    config: Config;
    catalog: CatalogService;
    discovery: DiscoveryService;
    permissions: PermissionEvaluator;
    auth: AuthService;
    httpAuth: HttpAuthService;
    authStrategyMap: {
        [key: string]: AuthenticationStrategy;
    };
    fetcher: KubernetesFetcher;
    clusterSupplier: KubernetesClustersSupplier;
    serviceLocator: KubernetesServiceLocator;
    objectsProvider: KubernetesObjectsProvider;
    customRouter?: KubernetesRouterFactory;
}
export declare class KubernetesRouter {
    static create(env: KubernetesEnvironment): KubernetesRouter;
    protected readonly env: KubernetesEnvironment;
    constructor(env: KubernetesEnvironment);
    getRouter(): Promise<express.Router>;
    private buildProxy;
    private buildDefaultRouter;
    private fetchClusterDetails;
}
