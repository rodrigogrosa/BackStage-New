import { TableColumn, TableOptions, TableProps } from '@backstage/core-components';
import { DocsTableRow } from './types';
/**
 * Props for {@link EntityListDocsTable}.
 *
 * @public
 */
export type EntityListDocsTableProps = {
    columns?: TableColumn<DocsTableRow>[];
    actions?: TableProps<DocsTableRow>['actions'];
    options?: TableOptions<DocsTableRow>;
};
/**
 * Component which renders a table with entities from catalog.
 *
 * @public
 */
export declare const EntityListDocsTable: {
    (props: EntityListDocsTableProps): import("react/jsx-runtime").JSX.Element;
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
