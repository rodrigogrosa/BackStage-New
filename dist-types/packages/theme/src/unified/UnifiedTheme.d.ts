import { Theme as Mui4Theme, ThemeOptions as ThemeOptionsV4 } from '@material-ui/core/styles';
import type { PaletteOptions as PaletteOptionsV4 } from '@material-ui/core/styles/createPalette';
import { Theme as Mui5Theme, PaletteOptions as PaletteOptionsV5, ThemeOptions as ThemeOptionsV5 } from '@mui/material/styles';
import { BackstageTypography, PageTheme } from '../base/types';
import { SupportedThemes, SupportedVersions, UnifiedTheme } from './types';
export declare class UnifiedThemeHolder implements UnifiedTheme {
    #private;
    constructor(v4?: Mui4Theme, v5?: Mui5Theme);
    getTheme(version: SupportedVersions): SupportedThemes | undefined;
}
/**
 * Options for creating a new {@link UnifiedTheme}.
 *
 * @public
 */
export interface UnifiedThemeOptions {
    palette: PaletteOptionsV4 & PaletteOptionsV5;
    defaultPageTheme?: string;
    pageTheme?: Record<string, PageTheme>;
    fontFamily?: string;
    htmlFontSize?: number;
    components?: ThemeOptionsV5['components'];
    typography?: BackstageTypography;
}
/**
 * Creates a new {@link UnifiedTheme} using the provided options.
 *
 * @public
 */
export declare function createUnifiedTheme(options: UnifiedThemeOptions): UnifiedTheme;
/**
 * Creates a new {@link UnifiedTheme} using Material UI v4 theme options.
 * Note that this uses `adaptV4Theme` from Material UI v5, which is deprecated.
 *
 * @public
 */
export declare function createUnifiedThemeFromV4(options: ThemeOptionsV4): UnifiedTheme;
