import { UserListFilterKind } from '../../types';
import { EntityOwnerPickerProps } from '../EntityOwnerPicker';
/**
 * Props for default filters.
 *
 * @public
 */
export type DefaultFiltersProps = {
    initialKind?: string;
    initiallySelectedFilter?: UserListFilterKind;
    ownerPickerMode?: EntityOwnerPickerProps['mode'];
    initiallySelectedNamespaces?: string[];
};
/** @public */
export declare const DefaultFilters: (props: DefaultFiltersProps) => import("react/jsx-runtime").JSX.Element;
