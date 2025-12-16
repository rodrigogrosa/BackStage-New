import { Theme as Mui4Theme } from '@material-ui/core/styles';
import { Theme as Mui5Theme } from '@mui/material/styles';
/**
 * Supported Material UI Versions
 *
 * Currently: 'v4' and 'v5'.
 *
 * @public
 */
export type SupportedVersions = 'v4' | 'v5';
/**
 * Supported Material UI Theme Types for `SupportedVersions`
 *
 * @public
 */
export type SupportedThemes = Mui4Theme | Mui5Theme;
/**
 * A container of one theme for multiple different Material UI versions.
 *
 * Currently known keys are 'v4' and 'v5'.
 *
 * @public
 */
export interface UnifiedTheme {
    getTheme(version: SupportedVersions): SupportedThemes | undefined;
}
