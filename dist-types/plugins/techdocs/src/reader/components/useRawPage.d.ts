import { CompoundEntityRef } from '@backstage/catalog-model';
import { AsyncState } from 'react-use/esm/useAsync';
export type RawPage = {
    content: string;
    path: string;
    entityId: CompoundEntityRef;
};
export declare function useRawPage(path: string, kind: string, namespace: string, name: string): AsyncState<RawPage> & {
    retry(): void;
};
