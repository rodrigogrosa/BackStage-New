import { TableColumn, TableProps } from '@backstage/core-components';
import { ReactNode } from 'react';
import { CatalogTableColumnsFunc, CatalogTableRow } from './types';
/**
 * Props for {@link CatalogTable}.
 *
 * @public
 */
export interface CatalogTableProps {
    columns?: TableColumn<CatalogTableRow>[] | CatalogTableColumnsFunc;
    actions?: TableProps<CatalogTableRow>['actions'];
    tableOptions?: TableProps<CatalogTableRow>['options'];
    emptyContent?: ReactNode;
    /**
     * A static title to use for the table. If not provided, a title will be
     * generated based on the current Kind and Type filters and total number of items.
     */
    title?: string;
    subtitle?: string;
}
/**
 * CatalogTable is a wrapper around the Table component that is pre-configured
 * to display catalog entities.
 *
 * @remarks
 *
 * See {@link https://backstage.io/docs/features/software-catalog/catalog-customization}
 *
 * @public
 */
export declare const CatalogTable: {
    (props: CatalogTableProps): import("react/jsx-runtime").JSX.Element;
    columns: Readonly<{
        createNameColumn(options?: {
            defaultKind?: string;
        }): TableColumn<CatalogTableRow>;
        createSystemColumn(): TableColumn<CatalogTableRow>;
        createOwnerColumn(): TableColumn<CatalogTableRow>;
        createSpecTargetsColumn(): TableColumn<CatalogTableRow>;
        createSpecTypeColumn(options?: {
            hidden: boolean;
        }): TableColumn<CatalogTableRow>;
        createSpecLifecycleColumn(): TableColumn<CatalogTableRow>;
        createMetadataDescriptionColumn(): TableColumn<CatalogTableRow>;
        createTagsColumn(): TableColumn<CatalogTableRow>;
        createTitleColumn(options?: {
            hidden?: boolean;
        }): TableColumn<CatalogTableRow>;
        createLabelColumn(key: string, options?: {
            title?: string;
            defaultValue?: string;
        }): TableColumn<CatalogTableRow>;
        createNamespaceColumn(): TableColumn<CatalogTableRow>;
    }>;
    defaultColumnsFunc: CatalogTableColumnsFunc;
};
