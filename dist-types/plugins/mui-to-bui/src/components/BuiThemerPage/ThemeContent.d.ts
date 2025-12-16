import { Theme } from '@mui/material/styles';
interface ThemeContentProps {
    themeId: string;
    themeTitle: string;
    variant: 'light' | 'dark';
    muiTheme: Theme;
}
export declare function ThemeContent({ themeId, themeTitle, variant, muiTheme, }: ThemeContentProps): import("react/jsx-runtime").JSX.Element;
export {};
