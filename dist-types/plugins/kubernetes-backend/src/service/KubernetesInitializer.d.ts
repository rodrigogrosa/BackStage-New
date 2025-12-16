import { AuthenticationStrategy, KubernetesClustersSupplier, KubernetesClusterSupplierFactory, KubernetesFetcher, KubernetesFetcherFactory, KubernetesObjectsProviderFactory, KubernetesServiceLocator, KubernetesServiceLocatorFactory } from '@backstage/plugin-kubernetes-node';
import { AuthService, LoggerService, RootConfigService } from '@backstage/backend-plugin-api';
import { CatalogService } from '@backstage/plugin-catalog-node';
type Opts = {
    fetcher?: KubernetesFetcherFactory;
    clusterSupplier?: KubernetesClusterSupplierFactory;
    serviceLocator?: KubernetesServiceLocatorFactory;
    objectsProvider?: KubernetesObjectsProviderFactory;
    authStrategyMap?: Map<string, AuthenticationStrategy>;
    logger: LoggerService;
    config: RootConfigService;
    catalog: CatalogService;
    auth: AuthService;
};
export declare class KubernetesInitializer {
    private readonly opts;
    constructor(opts: Opts);
    static create(opts: Opts): KubernetesInitializer;
    private defaultFetcher;
    private defaultAuthStrategy;
    private defaultClusterSupplier;
    private defaultServiceLocator;
    private defaultObjectsProvider;
    private defaultObjectsProviderOptions;
    init(): Promise<{
        fetcher: KubernetesFetcher;
        authStrategyMap: Map<string, AuthenticationStrategy>;
        clusterSupplier: KubernetesClustersSupplier;
        serviceLocator: KubernetesServiceLocator;
        objectsProvider: import("@backstage/plugin-kubernetes-node").KubernetesObjectsProvider;
    }>;
}
export {};
