import { TableColumn, TableProps } from '@backstage/core-components';
import { EntityListPagination, EntityOwnerPickerProps, UserListFilterKind } from '@backstage/plugin-catalog-react';
import { ReactNode } from 'react';
import { CatalogTableRow } from '../CatalogTable';
import { CatalogTableColumnsFunc } from '../CatalogTable/types';
/**
 * Props for root catalog pages.
 *
 * @public
 */
export interface DefaultCatalogPageProps {
    initiallySelectedFilter?: UserListFilterKind;
    columns?: TableColumn<CatalogTableRow>[] | CatalogTableColumnsFunc;
    actions?: TableProps<CatalogTableRow>['actions'];
    initialKind?: string;
    tableOptions?: TableProps<CatalogTableRow>['options'];
    emptyContent?: ReactNode;
    ownerPickerMode?: EntityOwnerPickerProps['mode'];
    filters?: ReactNode;
    initiallySelectedNamespaces?: string[];
    pagination?: EntityListPagination;
}
export declare function DefaultCatalogPage(props: DefaultCatalogPageProps): import("react/jsx-runtime").JSX.Element;
