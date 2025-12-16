import { ApiEntity } from '@backstage/catalog-model';
import { InfoCardVariants, TableColumn, TableOptions } from '@backstage/core-components';
/**
 * @public
 */
export declare const ConsumedApisCard: (props: {
    variant?: InfoCardVariants;
    title?: string;
    columns?: TableColumn<ApiEntity>[];
    tableOptions?: TableOptions;
}) => import("react/jsx-runtime").JSX.Element;
