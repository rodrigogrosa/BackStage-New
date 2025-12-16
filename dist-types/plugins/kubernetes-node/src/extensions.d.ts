import { AuthenticationStrategy, CustomResource, ObjectToFetch, KubernetesClustersSupplier, KubernetesFetcher, KubernetesObjectsProvider, KubernetesServiceLocator } from '@backstage/plugin-kubernetes-node';
import type express from 'express';
/**
 * A factory function for creating a KubernetesObjectsProvider.
 *
 * @public
 */
export type KubernetesObjectsProviderFactory = (opts: {
    getDefault: () => Promise<KubernetesObjectsProvider>;
    clusterSupplier: KubernetesClustersSupplier;
    serviceLocator: KubernetesServiceLocator;
    fetcher: KubernetesFetcher;
    customResources: CustomResource[];
    objectTypesToFetch?: ObjectToFetch[];
    authStrategy: AuthenticationStrategy;
}) => Promise<KubernetesObjectsProvider>;
/**
 * The interface for {@link kubernetesObjectsProviderExtensionPoint}.
 *
 * @public
 */
export interface KubernetesObjectsProviderExtensionPoint {
    addObjectsProvider(provider: KubernetesObjectsProvider | KubernetesObjectsProviderFactory): void;
}
/**
 * An extension point the exposes the ability to configure a objects provider.
 *
 * @public
 */
export declare const kubernetesObjectsProviderExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<KubernetesObjectsProviderExtensionPoint>;
/**
 * A factory function for creating a KubernetesClustersSupplier.
 *
 * @public
 */
export type KubernetesClusterSupplierFactory = (opts: {
    getDefault: () => Promise<KubernetesClustersSupplier>;
}) => Promise<KubernetesClustersSupplier>;
/**
 * The interface for {@link kubernetesClusterSupplierExtensionPoint}.
 *
 * @public
 */
export interface KubernetesClusterSupplierExtensionPoint {
    addClusterSupplier(clusterSupplier: KubernetesClustersSupplier | KubernetesClusterSupplierFactory): void;
}
/**
 * An extension point the exposes the ability to configure a cluster supplier.
 *
 * @public
 */
export declare const kubernetesClusterSupplierExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<KubernetesClusterSupplierExtensionPoint>;
/**
 * The interface for {@link kubernetesAuthStrategyExtensionPoint}.
 *
 * @public
 */
export interface KubernetesAuthStrategyExtensionPoint {
    addAuthStrategy(key: string, strategy: AuthenticationStrategy): void;
}
/**
 * An extension point the exposes the ability to add an Auth Strategy.
 *
 * @public
 */
export declare const kubernetesAuthStrategyExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<KubernetesAuthStrategyExtensionPoint>;
/**
 * A factory function for creating a KubernetesFetcher.
 *
 * @public
 */
export type KubernetesFetcherFactory = (opts: {
    getDefault: () => Promise<KubernetesFetcher>;
}) => Promise<KubernetesFetcher>;
/**
 * The interface for {@link kubernetesFetcherExtensionPoint}.
 *
 * @public
 */
export interface KubernetesFetcherExtensionPoint {
    addFetcher(fetcher: KubernetesFetcher | KubernetesFetcherFactory): void;
}
/**
 * An extension point the exposes the ability to configure a kubernetes fetcher.
 *
 * @public
 */
export declare const kubernetesFetcherExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<KubernetesFetcherExtensionPoint>;
/**
 * A factory function for creating a KubernetesServiceLocator.
 *
 * @public
 */
export type KubernetesServiceLocatorFactory = (opts: {
    getDefault: () => Promise<KubernetesServiceLocator>;
    clusterSupplier: KubernetesClustersSupplier;
}) => Promise<KubernetesServiceLocator>;
/**
 * The interface for {@link kubernetesServiceLocatorExtensionPoint}.
 *
 * @public
 */
export interface KubernetesServiceLocatorExtensionPoint {
    addServiceLocator(serviceLocator: KubernetesServiceLocator | KubernetesServiceLocatorFactory): void;
}
/**
 * An extension point the exposes the ability to configure a kubernetes service locator.
 *
 * @public
 */
export declare const kubernetesServiceLocatorExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<KubernetesServiceLocatorExtensionPoint>;
/**
 * A factory function for creating a kubernetes router.
 *
 * @public
 */
export type KubernetesRouterFactory = (opts: {
    getDefault: () => express.Router;
    objectsProvider: KubernetesObjectsProvider;
    clusterSupplier: KubernetesClustersSupplier;
    authStrategyMap: {
        [key: string]: AuthenticationStrategy;
    };
}) => express.Router;
/**
 * The interface for {@link kubernetesRouterExtensionPoint}.
 *
 * @public
 */
export interface KubernetesRouterExtensionPoint {
    addRouter(router: KubernetesRouterFactory): void;
}
/**
 * An extension point the exposes the ability to configure a kubernetes service locator.
 *
 * @public
 */
export declare const kubernetesRouterExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<KubernetesRouterExtensionPoint>;
