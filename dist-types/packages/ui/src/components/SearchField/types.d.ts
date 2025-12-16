import type { SearchFieldProps as AriaSearchFieldProps } from 'react-aria-components';
import { ReactNode } from 'react';
import type { Breakpoint } from '../../types';
import type { FieldLabelProps } from '../FieldLabel/types';
/** @public */
export interface SearchFieldProps extends AriaSearchFieldProps, Omit<FieldLabelProps, 'htmlFor' | 'id' | 'className'> {
    /**
     * An icon to render before the input
     */
    icon?: ReactNode | false;
    /**
     * The size of the text field
     * @defaultValue 'medium'
     */
    size?: 'small' | 'medium' | Partial<Record<Breakpoint, 'small' | 'medium'>>;
    /**
     * The placeholder text for the input
     */
    placeholder?: string;
    /**
     * Controls whether the SearchField starts in a collapsed state.
     */
    startCollapsed?: boolean;
}
