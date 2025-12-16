import { Config } from '@backstage/config';
import type { HostDiscoveryEndpoint } from './HostDiscovery';
export declare function getEndpoints(config: Config): HostDiscoveryEndpoint[];
