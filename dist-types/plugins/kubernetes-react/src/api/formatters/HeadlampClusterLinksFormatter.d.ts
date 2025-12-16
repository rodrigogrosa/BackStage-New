import { ClusterLinksFormatter, ClusterLinksFormatterOptions } from '../../types';
/** @public */
export declare class HeadlampClusterLinksFormatter implements ClusterLinksFormatter {
    formatClusterLink(options: ClusterLinksFormatterOptions): Promise<URL>;
    private readonly NAMESPACED_RESOURCES;
    private getHeadlampPath;
}
