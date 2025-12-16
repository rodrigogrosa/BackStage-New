import { Entity } from '@backstage/catalog-model';
import { ReactNode } from 'react';
import { InfoCardVariants, TableColumn, TableOptions } from '@backstage/core-components';
/**
 * Props for {@link EntityTable}.
 *
 * @public
 */
export interface EntityTableProps<T extends Entity> {
    title: string;
    variant?: InfoCardVariants;
    entities: T[];
    emptyContent?: ReactNode;
    columns: TableColumn<T>[];
    tableOptions?: TableOptions;
}
/**
 * A general entity table component, that can be used for composing more
 * specific entity tables.
 *
 * @public
 */
export declare const EntityTable: {
    <T extends Entity>(props: EntityTableProps<T>): import("react/jsx-runtime").JSX.Element;
    columns: Readonly<{
        createEntityRefColumn<T extends Entity>(options: {
            defaultKind?: string;
        }): TableColumn<T>;
        createEntityRelationColumn<T extends Entity>(options: {
            title: string | JSX.Element;
            relation: string;
            defaultKind?: string;
            filter?: {
                kind: string;
            };
        }): TableColumn<T>;
        createOwnerColumn<T extends Entity>(): TableColumn<T>;
        createDomainColumn<T extends Entity>(): TableColumn<T>;
        createSystemColumn<T extends Entity>(): TableColumn<T>;
        createMetadataDescriptionColumn<T extends Entity>(): TableColumn<T>;
        createSpecLifecycleColumn<T extends Entity>(): TableColumn<T>;
        createSpecTypeColumn<T extends Entity>(): TableColumn<T>;
    }>;
    systemEntityColumns: TableColumn<import("@backstage/catalog-model").SystemEntity>[];
    componentEntityColumns: TableColumn<import("@backstage/catalog-model").ComponentEntity>[];
};
