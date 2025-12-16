import { Config } from '@backstage/config';
import { Duration } from 'luxon';
import { AuthService, LoggerService } from '@backstage/backend-plugin-api';
import { AuthenticationStrategy, KubernetesClustersSupplier } from '@backstage/plugin-kubernetes-node';
import { CatalogService } from '@backstage/plugin-catalog-node';
export declare const getCombinedClusterSupplier: (rootConfig: Config, catalogService: CatalogService, authStrategy: AuthenticationStrategy, logger: LoggerService, refreshInterval: Duration | undefined, auth: AuthService) => KubernetesClustersSupplier;
