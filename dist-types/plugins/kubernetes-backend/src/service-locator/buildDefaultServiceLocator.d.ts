import { RootConfigService } from '@backstage/backend-plugin-api';
import { KubernetesClustersSupplier } from '@backstage/plugin-kubernetes-node';
import { MultiTenantServiceLocator } from './MultiTenantServiceLocator';
import { SingleTenantServiceLocator } from './SingleTenantServiceLocator';
import { CatalogRelationServiceLocator } from './CatalogRelationServiceLocator';
export declare const buildDefaultServiceLocator: ({ config, clusterSupplier, }: {
    config: RootConfigService;
    clusterSupplier: KubernetesClustersSupplier;
}) => MultiTenantServiceLocator | SingleTenantServiceLocator | CatalogRelationServiceLocator;
