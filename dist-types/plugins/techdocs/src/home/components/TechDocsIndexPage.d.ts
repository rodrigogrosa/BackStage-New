import { FC } from 'react';
import { TableColumn, TableProps, TableOptions } from '@backstage/core-components';
import { EntityListPagination, EntityOwnerPickerProps, UserListFilterKind } from '@backstage/plugin-catalog-react';
import { DocsTableRow } from './Tables';
/**
 * Props for {@link TechDocsIndexPage}
 *
 * @public
 */
export type TechDocsIndexPageProps = {
    initialFilter?: UserListFilterKind;
    columns?: TableColumn<DocsTableRow>[];
    actions?: TableProps<DocsTableRow>['actions'];
    ownerPickerMode?: EntityOwnerPickerProps['mode'];
    pagination?: EntityListPagination;
    options?: TableOptions<DocsTableRow>;
    PageWrapper?: FC;
    CustomHeader?: FC;
};
export declare const TechDocsIndexPage: (props: TechDocsIndexPageProps) => import("react/jsx-runtime").JSX.Element;
