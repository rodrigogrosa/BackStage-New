export declare function command({ abortSignal, isWatch, }: {
    abortSignal?: AbortController;
    isWatch?: boolean;
}, serverAdditionalProperties?: string): Promise<void>;
