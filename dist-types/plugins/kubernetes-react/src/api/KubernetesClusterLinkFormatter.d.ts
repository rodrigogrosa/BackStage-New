import { KubernetesClusterLinkFormatterApi, FormatClusterLinkOptions } from './types';
import { ClusterLinksFormatter } from '../types';
/** @public */
export declare class KubernetesClusterLinkFormatter implements KubernetesClusterLinkFormatterApi {
    private readonly formatters;
    private readonly defaultFormatterName;
    constructor(options: {
        formatters: Record<string, ClusterLinksFormatter>;
        defaultFormatterName: string;
    });
    formatClusterLink(options: FormatClusterLinkOptions): Promise<string | undefined>;
}
