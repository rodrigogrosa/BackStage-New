export type DocumentMetadata = {
    title: string;
    owner: string;
    system?: string;
    description?: string;
    lifecycle?: string;
};
export type DocumentSummary = DocumentMetadata & {
    slug: string;
    path: string;
};
export declare const swaggerDocsModule: import("@backstage/backend-plugin-api").BackendFeature;
export default swaggerDocsModule;
