import { Entity } from '@backstage/catalog-model';
type QueryEntitiesResponse = {
    items: Entity[];
    cursor?: string;
};
export declare function useQueryEntities(): import("react-use/esm/useAsyncFn").AsyncFnReturn<(request: {
    text: string;
} | QueryEntitiesResponse, options?: {
    limit: number;
}) => Promise<QueryEntitiesResponse>>;
export {};
