/**
 * Fetch and return all available kinds.
 */
export declare function useAllKinds(): {
    loading: boolean;
    error?: Error;
    allKinds: Map<string, string>;
};
/**
 * Filter and capitalize accessible kinds.
 */
export declare function filterKinds(allKinds: Map<string, string>, allowedKinds?: string[], forcedKinds?: string): Map<string, string>;
