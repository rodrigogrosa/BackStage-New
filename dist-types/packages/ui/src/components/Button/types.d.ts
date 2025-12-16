import { Breakpoint } from '../..';
import { ReactElement, ReactNode } from 'react';
import { ButtonProps as RAButtonProps } from 'react-aria-components';
/**
 * Properties for {@link Button}
 *
 * @public
 */
export interface ButtonProps extends RAButtonProps {
    size?: 'small' | 'medium' | Partial<Record<Breakpoint, 'small' | 'medium'>>;
    variant?: 'primary' | 'secondary' | 'tertiary' | Partial<Record<Breakpoint, 'primary' | 'secondary' | 'tertiary'>>;
    iconStart?: ReactElement;
    iconEnd?: ReactElement;
    children?: ReactNode;
    loading?: boolean;
}
