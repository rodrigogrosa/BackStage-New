import type { TagGroupProps as ReactAriaTagGroupProps, TagListProps as ReactAriaTagListProps, TagProps as ReactAriaTagProps } from 'react-aria-components';
/**
 * Props for the TagGroup component.
 *
 * @public
 */
export interface TagGroupProps<T> extends Omit<ReactAriaTagGroupProps, 'children'>, Pick<ReactAriaTagListProps<T>, 'items' | 'children' | 'renderEmptyState'> {
}
/**
 * Props for the Tag component.
 *
 * @public
 */
export interface TagProps extends ReactAriaTagProps {
    /**
     * The icon to display in the chip.
     */
    icon?: React.ReactNode;
    /**
     * The size of the chip.
     */
    size?: 'small' | 'medium';
}
