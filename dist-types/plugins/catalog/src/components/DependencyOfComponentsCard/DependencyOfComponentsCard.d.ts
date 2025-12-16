import { ComponentEntity } from '@backstage/catalog-model';
import { InfoCardVariants, TableColumn, TableOptions } from '@backstage/core-components';
/** @public */
export interface DependencyOfComponentsCardProps {
    variant?: InfoCardVariants;
    title?: string;
    columns?: TableColumn<ComponentEntity>[];
    tableOptions?: TableOptions;
}
export declare function DependencyOfComponentsCard(props: DependencyOfComponentsCardProps): import("react/jsx-runtime").JSX.Element;
