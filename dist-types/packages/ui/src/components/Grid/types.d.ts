import type { Space, SpaceProps, Responsive, Columns } from '../../types';
/** @public */
export interface GridProps extends SpaceProps {
    children?: React.ReactNode;
    className?: string;
    columns?: Responsive<Columns>;
    gap?: Responsive<Space>;
    style?: React.CSSProperties;
}
/** @public */
export interface GridItemProps {
    children?: React.ReactNode;
    className?: string;
    colSpan?: Responsive<Columns>;
    colEnd?: Responsive<Columns>;
    colStart?: Responsive<Columns>;
    rowSpan?: Responsive<Columns>;
    style?: React.CSSProperties;
}
