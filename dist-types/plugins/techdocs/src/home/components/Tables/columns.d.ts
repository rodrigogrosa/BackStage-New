import { TableColumn } from '@backstage/core-components';
import { DocsTableRow } from './types';
/**
 * Not directly exported, but through DocsTable.columns and EntityListDocsTable.columns
 *
 * @public
 */
export declare const columnFactories: {
    createTitleColumn(options?: {
        hidden?: boolean;
    }): TableColumn<DocsTableRow>;
    createNameColumn(): TableColumn<DocsTableRow>;
    createOwnerColumn(): TableColumn<DocsTableRow>;
    createKindColumn(): TableColumn<DocsTableRow>;
    createTypeColumn(): TableColumn<DocsTableRow>;
};
export declare const defaultColumns: TableColumn<DocsTableRow>[];
