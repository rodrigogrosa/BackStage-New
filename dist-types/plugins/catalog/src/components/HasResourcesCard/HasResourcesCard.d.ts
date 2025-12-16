import { ResourceEntity } from '@backstage/catalog-model';
import { InfoCardVariants, TableColumn, TableOptions } from '@backstage/core-components';
/** @public */
export interface HasResourcesCardProps {
    variant?: InfoCardVariants;
    title?: string;
    columns?: TableColumn<ResourceEntity>[];
    tableOptions?: TableOptions;
}
export declare function HasResourcesCard(props: HasResourcesCardProps): import("react/jsx-runtime").JSX.Element;
