/**
 * Contains mapping between Backstage release and package versions.
 * @public
 */
export type ReleaseManifest = {
    releaseVersion: string;
    packages: {
        name: string;
        version: string;
    }[];
};
/**
 * Options for {@link getManifestByVersion}.
 * @public
 */
export type GetManifestByVersionOptions = {
    version: string;
    fetch?: (url: string, options?: {
        signal?: AbortSignal;
    }) => Promise<Pick<Response, 'status' | 'json' | 'url'>>;
    gitHubRawBaseUrl?: string;
    versionsBaseUrl?: string;
};
export declare function withFallback<T>(fn1: (signal: AbortSignal) => Promise<T>, fn2: (signal: AbortSignal) => Promise<T>, fallbackDelayMs: number): Promise<T>;
/**
 * Returns a release manifest based on supplied version.
 * @public
 */
export declare function getManifestByVersion(options: GetManifestByVersionOptions): Promise<ReleaseManifest>;
/**
 * Options for {@link getManifestByReleaseLine}.
 * @public
 */
export type GetManifestByReleaseLineOptions = {
    releaseLine: string;
    fetch?: (url: string, options?: {
        signal?: AbortSignal;
    }) => Promise<Pick<Response, 'ok' | 'status' | 'text' | 'json' | 'url'>>;
    gitHubRawBaseUrl?: string;
    versionsBaseUrl?: string;
};
/**
 * Returns a release manifest based on supplied release line.
 * @public
 */
export declare function getManifestByReleaseLine(options: GetManifestByReleaseLineOptions): Promise<ReleaseManifest>;
