import type { Theme, ThemeOptions } from '@material-ui/core/styles/createTheme';
import { Overrides } from '@material-ui/core/styles/overrides';
import { SimpleThemeOptions } from './types';
/**
 * An old helper for creating Material UI v4 theme options.
 *
 * @public
 * @deprecated Use {@link createBaseThemeOptions} instead.
 */
export declare function createThemeOptions(options: SimpleThemeOptions): ThemeOptions;
/**
 * * An old helper for creating Material UI v4 theme overrides.
 *
 * @public
 * @deprecated Use {@link defaultComponentThemes} with {@link transformV5ComponentThemesToV4} instead.
 */
export declare function createThemeOverrides(theme: Theme): Overrides;
/**
 * The old method to create a Backstage Material UI v4 theme using a palette.
 * The theme is created with the common Backstage options and component styles.
 *
 * @public
 * @deprecated Use {@link createUnifiedTheme} instead.
 */
export declare function createTheme(options: SimpleThemeOptions): Theme;
