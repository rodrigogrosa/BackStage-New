import { SrvRecord } from 'dns';
/**
 * Helps with resolution and caching of SRV lookups.
 *
 * Supports URLs on the form `http+srv://myplugin.services.region.example.net/api/myplugin`
 */
export declare class SrvResolvers {
    #private;
    constructor(options?: {
        resolveSrv?: (host: string) => Promise<SrvRecord[]>;
        cacheTtlMillis?: number;
    });
    isSrvUrl(url: string): boolean;
    /**
     * Get a resolver function for a given SRV form URL.
     *
     * @param url An SRV form URL, e.g. `http+srv://myplugin.services.region.example.net/api/myplugin`
     * @returns A function that returns resolved URLs, e.g. `http://1234abcd.region.example.net:8080/api/myplugin`
     */
    getResolver(url: string): () => Promise<string>;
}
