import { ComponentProps } from 'react';
import IconButton from '@material-ui/core/IconButton';
/**
 * @public
 */
export type FavoriteToggleIconClassKey = 'icon' | 'iconBorder';
/**
 * Icon used in FavoriteToggle component.
 *
 * Can be used independently, useful when used as {@link @material-table/core#MaterialTableProps.actions} in {@link @material-table/core#MaterialTable}
 *
 * @public
 */
export declare function FavoriteToggleIcon(props: {
    isFavorite: boolean;
}): import("react/jsx-runtime").JSX.Element;
/**
 * Props for the {@link FavoriteToggle} component.
 *
 * @public
 */
export type FavoriteToggleProps = ComponentProps<typeof IconButton> & {
    id: string;
    title: string;
    isFavorite: boolean;
    onToggle: (value: boolean) => void;
};
/**
 * Toggle encapsulating logic for marking something as favorite,
 * primarily used in various instances of entity lists and cards but can be used elsewhere.
 *
 * This component can only be used in as a controlled toggle and does not keep internal state.
 *
 * @public
 */
export declare function FavoriteToggle(props: FavoriteToggleProps): import("react/jsx-runtime").JSX.Element;
