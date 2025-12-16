import { ComponentEntity } from '@backstage/catalog-model';
import { InfoCardVariants, TableColumn, TableOptions } from '@backstage/core-components';
/** @public */
export interface HasSubcomponentsCardProps {
    variant?: InfoCardVariants;
    title?: string;
    columns?: TableColumn<ComponentEntity>[];
    tableOptions?: TableOptions;
    kind?: string;
}
export declare function HasSubcomponentsCard(props: HasSubcomponentsCardProps): import("react/jsx-runtime").JSX.Element;
