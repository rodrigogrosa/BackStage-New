import { TechDocsDocument } from '@backstage/plugin-techdocs-node';
/** @public */
export interface MkSearchIndexDoc {
    title: string;
    text: string;
    location: string;
    tags?: string[];
}
/** @public */
export type TechDocsCollatorDocumentTransformer = (doc: MkSearchIndexDoc) => Partial<Omit<TechDocsDocument, 'location' | 'authorization' | 'kind' | 'namespace' | 'name' | 'lifecycle' | 'owner'>>;
