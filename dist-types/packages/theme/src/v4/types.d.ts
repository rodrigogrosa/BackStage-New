import type { Theme as MuiTheme, ThemeOptions as MuiThemeOptions } from '@material-ui/core/styles/createTheme';
import type { PaletteOptions as MuiPaletteOptions, Palette as MuiPalette } from '@material-ui/core/styles/createPalette';
import { BackstagePaletteAdditions, BackstageThemeAdditions, BackstageTypography, PageTheme, PageThemeSelector } from '../base/types';
/**
 * The full Backstage palette.
 *
 * @public
 * @deprecated This type is deprecated, the Material UI Palette type is now always extended instead.
 */
export type BackstagePalette = MuiPalette & BackstagePaletteAdditions;
/**
 * The full Backstage palette options.
 *
 * @public
 * @deprecated This type is deprecated, the Material UI PaletteOptions type is now always extended instead.
 */
export type BackstagePaletteOptions = MuiPaletteOptions & BackstagePaletteAdditions;
/**
 * Backstage theme options.
 *
 * @public
 * @deprecated This type is deprecated, the Material UI ThemeOptions type is now always extended instead.
 * @remarks
 *
 * This is essentially a partial theme definition made by the user, that then
 * gets merged together with defaults and other values to form the final
 * {@link BackstageTheme}.
 *
 */
export interface BackstageThemeOptions extends MuiThemeOptions {
    palette: BackstagePaletteOptions;
    page: PageTheme;
    getPageTheme: (selector: PageThemeSelector) => PageTheme;
}
/**
 * A Backstage theme.
 *
 * @public
 * @deprecated This type is deprecated, the Material UI Theme type is now always extended instead.
 */
export interface BackstageTheme extends MuiTheme {
    palette: BackstagePalette;
    page: PageTheme;
    getPageTheme: (selector: PageThemeSelector) => PageTheme;
}
/**
 * A simpler configuration for creating a new theme that just tweaks some parts
 * of the backstage one.
 *
 * @public
 * @deprecated Use {@link BaseThemeOptionsInput} instead.
 */
export type SimpleThemeOptions = {
    palette: MuiPaletteOptions;
    defaultPageTheme?: string;
    pageTheme?: Record<string, PageTheme>;
    fontFamily?: string;
    htmlFontSize?: number;
    typography?: BackstageTypography;
};
declare module '@material-ui/core/styles/createPalette' {
    interface Palette extends BackstagePaletteAdditions {
    }
    interface PaletteOptions extends Partial<BackstagePaletteAdditions> {
    }
}
declare module '@material-ui/core/styles/createTheme' {
    interface Theme extends BackstageThemeAdditions {
    }
    interface ThemeOptions extends Partial<BackstageThemeAdditions> {
    }
}
