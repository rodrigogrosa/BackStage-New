import { DomainEntity } from '@backstage/catalog-model';
import { InfoCardVariants, TableColumn, TableOptions } from '@backstage/core-components';
/** @public */
export interface HasSubdomainsCardProps {
    variant?: InfoCardVariants;
    tableOptions?: TableOptions;
    columns?: TableColumn<DomainEntity>[];
    title?: string;
}
export declare function HasSubdomainsCard(props: HasSubdomainsCardProps): import("react/jsx-runtime").JSX.Element;
