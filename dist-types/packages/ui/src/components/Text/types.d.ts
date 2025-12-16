import type { ElementType, ComponentPropsWithRef } from 'react';
import type { Breakpoint, TextVariants, TextWeights, TextColors, TextColorStatus } from '../../types';
/** @public */
export type TextOwnProps = {
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'label' | 'div' | 'strong' | 'em' | 'small' | 'legend';
    variant?: TextVariants | Partial<Record<Breakpoint, TextVariants>>;
    weight?: TextWeights | Partial<Record<Breakpoint, TextWeights>>;
    color?: TextColors | TextColorStatus | Partial<Record<Breakpoint, TextColors | TextColorStatus>>;
    truncate?: boolean;
};
/** @public */
export type TextProps<T extends ElementType = 'span'> = TextOwnProps & Omit<ComponentPropsWithRef<T>, keyof TextOwnProps>;
