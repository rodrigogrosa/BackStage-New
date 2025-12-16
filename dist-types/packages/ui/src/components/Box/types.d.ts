import type { SpaceProps, Responsive } from '../../types';
/** @public */
export interface BoxProps extends SpaceProps {
    display?: Responsive<'none' | 'flex' | 'block' | 'inline'>;
    as?: keyof JSX.IntrinsicElements;
    width?: Responsive<string>;
    minWidth?: Responsive<string>;
    maxWidth?: Responsive<string>;
    height?: Responsive<string>;
    minHeight?: Responsive<string>;
    maxHeight?: Responsive<string>;
    position?: Responsive<'static' | 'relative' | 'absolute' | 'fixed' | 'sticky'>;
    children?: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
}
