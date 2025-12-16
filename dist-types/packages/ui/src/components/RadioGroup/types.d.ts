import type { RadioGroupProps as AriaRadioGroupProps, RadioProps as AriaRadioProps } from 'react-aria-components';
import type { FieldLabelProps } from '../FieldLabel/types';
import { ReactNode } from 'react';
/** @public */
export interface RadioGroupProps extends Omit<AriaRadioGroupProps, 'children'>, Omit<FieldLabelProps, 'htmlFor' | 'id' | 'className'> {
    children?: ReactNode;
}
/** @public */
export interface RadioProps extends AriaRadioProps {
}
