import type { TextFieldProps as AriaTextFieldProps } from 'react-aria-components';
import { ReactNode } from 'react';
import type { Breakpoint } from '../../types';
import type { FieldLabelProps } from '../FieldLabel/types';
/** @public */
export interface PasswordFieldProps extends AriaTextFieldProps, Omit<FieldLabelProps, 'htmlFor' | 'id' | 'className'> {
    /**
     * An icon to render before the input
     */
    icon?: ReactNode;
    /**
     * The size of the password field
     * @defaultValue 'medium'
     */
    size?: 'small' | 'medium' | Partial<Record<Breakpoint, 'small' | 'medium'>>;
    /**
     * Text to display in the input when it has no value
     */
    placeholder?: string;
}
