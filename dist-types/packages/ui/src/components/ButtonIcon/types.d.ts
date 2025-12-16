import { Breakpoint } from '../..';
import { ReactElement } from 'react';
import { ButtonProps as RAButtonProps } from 'react-aria-components';
/**
 * Properties for {@link ButtonIcon}
 *
 * @public
 */
export interface ButtonIconProps extends RAButtonProps {
    size?: 'small' | 'medium' | Partial<Record<Breakpoint, 'small' | 'medium'>>;
    variant?: 'primary' | 'secondary' | 'tertiary' | Partial<Record<Breakpoint, 'primary' | 'secondary' | 'tertiary'>>;
    icon?: ReactElement;
    loading?: boolean;
}
