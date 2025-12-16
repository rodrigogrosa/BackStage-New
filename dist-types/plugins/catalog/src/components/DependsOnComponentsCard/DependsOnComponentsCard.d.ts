import { ComponentEntity } from '@backstage/catalog-model';
import { InfoCardVariants, TableColumn, TableOptions } from '@backstage/core-components';
/** @public */
export interface DependsOnComponentsCardProps {
    variant?: InfoCardVariants;
    title?: string;
    columns?: TableColumn<ComponentEntity>[];
    tableOptions?: TableOptions;
}
export declare function DependsOnComponentsCard(props: DependsOnComponentsCardProps): import("react/jsx-runtime").JSX.Element;
