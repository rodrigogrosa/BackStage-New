import { Theme as Mui5Theme } from '@mui/material/styles';
export interface ConvertMuiToBuiThemeResult {
    css: string;
    styleObject: Record<string, string>;
}
/**
 * Converts a MUI v5 Theme to BUI CSS variables
 * @param theme - The MUI v5 theme to convert
 * @returns Object containing CSS string and style object with BUI variables
 */
export declare function convertMuiToBuiTheme(theme: Mui5Theme): ConvertMuiToBuiThemeResult;
