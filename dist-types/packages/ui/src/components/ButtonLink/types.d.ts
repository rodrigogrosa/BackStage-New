import { Breakpoint } from '../..';
import { ReactElement, ReactNode } from 'react';
import { LinkProps as RALinkProps } from 'react-aria-components';
/**
 * Properties for {@link ButtonLink}
 *
 * @public
 */
export interface ButtonLinkProps extends RALinkProps {
    size?: 'small' | 'medium' | Partial<Record<Breakpoint, 'small' | 'medium'>>;
    variant?: 'primary' | 'secondary' | 'tertiary' | Partial<Record<Breakpoint, 'primary' | 'secondary' | 'tertiary'>>;
    iconStart?: ReactElement;
    iconEnd?: ReactElement;
    children?: ReactNode;
}
