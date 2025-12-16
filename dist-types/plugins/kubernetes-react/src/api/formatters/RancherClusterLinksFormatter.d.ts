import { ClusterLinksFormatter, ClusterLinksFormatterOptions } from '../../types';
/** @public */
export declare class RancherClusterLinksFormatter implements ClusterLinksFormatter {
    formatClusterLink(options: ClusterLinksFormatterOptions): Promise<URL>;
}
