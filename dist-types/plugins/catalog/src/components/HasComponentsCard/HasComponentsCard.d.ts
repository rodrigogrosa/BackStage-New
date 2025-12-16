import { ComponentEntity } from '@backstage/catalog-model';
import { InfoCardVariants, TableColumn, TableOptions } from '@backstage/core-components';
/** @public */
export interface HasComponentsCardProps {
    variant?: InfoCardVariants;
    title?: string;
    columns?: TableColumn<ComponentEntity>[];
    tableOptions?: TableOptions;
}
export declare function HasComponentsCard(props: HasComponentsCardProps): import("react/jsx-runtime").JSX.Element;
