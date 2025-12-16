import { TableColumn, TableProps } from '@backstage/core-components';
import { CatalogTableRow } from '@backstage/plugin-catalog';
import { EntityListPagination, UserListFilterKind, EntityOwnerPickerProps } from '@backstage/plugin-catalog-react';
/**
 * DefaultApiExplorerPageProps
 * @public
 */
export type DefaultApiExplorerPageProps = {
    initiallySelectedFilter?: UserListFilterKind;
    columns?: TableColumn<CatalogTableRow>[];
    actions?: TableProps<CatalogTableRow>['actions'];
    ownerPickerMode?: EntityOwnerPickerProps['mode'];
    pagination?: EntityListPagination;
};
/**
 * DefaultApiExplorerPage
 * @public
 */
export declare const DefaultApiExplorerPage: (props: DefaultApiExplorerPageProps) => import("react/jsx-runtime").JSX.Element;
