import { ColumnBreakpoints } from './types';
import { InfoCardVariants } from '@backstage/core-components';
/** @public */
export interface EntityLinksCardProps {
    cols?: ColumnBreakpoints | number;
    variant?: InfoCardVariants;
}
export declare const EntityLinksCard: (props: EntityLinksCardProps) => import("react/jsx-runtime").JSX.Element;
