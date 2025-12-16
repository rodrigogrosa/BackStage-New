import { Breakpoint } from '../..';
import { ReactNode } from 'react';
import type { SelectProps as AriaSelectProps } from 'react-aria-components';
import type { FieldLabelProps } from '../FieldLabel/types';
/** @public */
export type Option = {
    value: string;
    label: string;
    disabled?: boolean;
};
/** @public */
export interface SelectProps<T extends 'single' | 'multiple'> extends AriaSelectProps<Option, T>, Omit<FieldLabelProps, 'htmlFor' | 'id' | 'className'> {
    /**
     * An icon to render before the input
     */
    icon?: ReactNode;
    /**
     * The size of the select field
     * @defaultValue 'small'
     */
    size?: 'small' | 'medium' | Partial<Record<Breakpoint, 'small' | 'medium'>>;
    /**
     * The options of the select field
     */
    options?: Array<Option>;
    /**
     * Enable search/filter functionality in the dropdown
     * @defaultValue false
     */
    searchable?: boolean;
    /**
     * placeholder text for the search input
     * only used when searchable is true
     * @defaultvalue 'search...'
     */
    searchPlaceholder?: string;
    /**
     * Selection mode, single or multiple
     * @defaultvalue 'single'
     */
    selectionMode?: T;
}
