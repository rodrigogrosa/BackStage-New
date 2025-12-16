import type { Overrides } from '@material-ui/core/styles/overrides';
import type { ComponentsProps } from '@material-ui/core/styles/props';
import { Theme, ThemeOptions } from '@mui/material/styles';
/**
 * Transform Material UI v5 component themes into a v4 theme props and overrides.
 *
 * @public
 */
export declare function transformV5ComponentThemesToV4(theme: Theme, components?: ThemeOptions['components']): {
    overrides: Overrides;
    props: ComponentsProps;
};
