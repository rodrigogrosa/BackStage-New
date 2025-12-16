import { Entity } from '@backstage/catalog-model';
import { TableColumn } from '@backstage/core-components';
/** @public */
export declare const columnFactories: Readonly<{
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
