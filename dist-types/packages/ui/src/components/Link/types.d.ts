import type { Breakpoint, TextColors, TextColorStatus, TextVariants, TextWeights } from '../../types';
import type { LinkProps as AriaLinkProps } from 'react-aria-components';
import type { ReactNode } from 'react';
/** @public */
export interface LinkProps extends AriaLinkProps {
    variant?: TextVariants | Partial<Record<Breakpoint, TextVariants>>;
    weight?: TextWeights | Partial<Record<Breakpoint, TextWeights>>;
    color?: TextColors | TextColorStatus | Partial<Record<Breakpoint, TextColors | TextColorStatus>>;
    truncate?: boolean;
    title?: string;
    children?: ReactNode;
}
