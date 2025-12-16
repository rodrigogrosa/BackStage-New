import { Entity } from '@backstage/catalog-model';
import { TableColumn, TableOptions, TableProps } from '@backstage/core-components';
import { DocsTableRow } from './types';
/**
 * Props for {@link DocsTable}.
 *
 * @public
 */
export type DocsTableProps = {
    entities: Entity[] | undefined;
    title?: string | undefined;
    loading?: boolean | undefined;
    columns?: TableColumn<DocsTableRow>[];
    actions?: TableProps<DocsTableRow>['actions'];
    options?: TableOptions<DocsTableRow>;
};
/**
 * Component which renders a table documents
 *
 * @public
 */
export declare const DocsTable: {
    (props: DocsTableProps): import("react/jsx-runtime").JSX.Element | null;
    columns: {
        createTitleColumn(options?: {
            hidden?: boolean;
        }): TableColumn<DocsTableRow>;
        createNameColumn(): TableColumn<DocsTableRow>;
        createOwnerColumn(): TableColumn<DocsTableRow>;
        createKindColumn(): TableColumn<DocsTableRow>;
        createTypeColumn(): TableColumn<DocsTableRow>;
    };
    actions: {
        createCopyDocsUrlAction(copyToClipboard: Function): (row: DocsTableRow) => {
            icon: () => import("react/jsx-runtime").JSX.Element;
            tooltip: string;
            onClick: () => any;
        };
        createStarEntityAction(isStarredEntity: Function, toggleStarredEntity: Function): (row: DocsTableRow) => {
            cellStyle: {
                paddingLeft: string;
            };
            icon: () => import("react/jsx-runtime").JSX.Element;
            tooltip: string;
            onClick: () => any;
        };
    };
};
