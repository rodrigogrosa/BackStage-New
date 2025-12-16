export declare function handleAutocompleteRequest({ resource, token, context, }: {
    resource: string;
    token: string;
    context: Record<string, string>;
}): Promise<{
    results: {
        title?: string;
        id: string;
    }[];
}>;
