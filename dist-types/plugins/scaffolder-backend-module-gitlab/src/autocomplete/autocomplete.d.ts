import { ScmIntegrationRegistry } from '@backstage/integration';
export declare function createHandleAutocompleteRequest(options: {
    integrations: ScmIntegrationRegistry;
}): ({ resource, token, context, }: {
    resource: string;
    token: string;
    context: Record<string, string>;
}) => Promise<{
    results: {
        title?: string;
        id: string;
    }[];
}>;
