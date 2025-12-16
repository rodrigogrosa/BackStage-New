import { SystemEntity } from '@backstage/catalog-model';
import { InfoCardVariants, TableColumn, TableOptions } from '@backstage/core-components';
/** @public */
export interface HasSystemsCardProps {
    variant?: InfoCardVariants;
    title?: string;
    columns?: TableColumn<SystemEntity>[];
    tableOptions?: TableOptions;
}
export declare function HasSystemsCard(props: HasSystemsCardProps): import("react/jsx-runtime").JSX.Element;
