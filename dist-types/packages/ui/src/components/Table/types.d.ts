import { CellProps as ReactAriaCellProps, ColumnProps as AriaColumnProps } from 'react-aria-components';
import type { TextColors } from '../../types';
/** @public */
export interface CellProps extends ReactAriaCellProps {
}
/** @public */
export interface CellTextProps extends ReactAriaCellProps {
    title: string;
    description?: string;
    color?: TextColors;
    leadingIcon?: React.ReactNode | null;
    href?: string;
}
/** @public */
export interface CellProfileProps extends ReactAriaCellProps {
    src?: string;
    name?: string;
    href?: string;
    description?: string;
    color?: TextColors;
}
/** @public */
export interface ColumnProps extends Omit<AriaColumnProps, 'children'> {
    children?: React.ReactNode;
}
