import { ResourceEntity } from '@backstage/catalog-model';
import { InfoCardVariants, TableColumn, TableOptions } from '@backstage/core-components';
/** @public */
export interface DependsOnResourcesCardProps {
    variant?: InfoCardVariants;
    title?: string;
    columns?: TableColumn<ResourceEntity>[];
    tableOptions?: TableOptions;
}
export declare function DependsOnResourcesCard(props: DependsOnResourcesCardProps): import("react/jsx-runtime").JSX.Element;
