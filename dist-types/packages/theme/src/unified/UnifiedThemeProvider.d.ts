import { ReactNode } from 'react';
import { UnifiedTheme } from './types';
/**
 * Props for {@link UnifiedThemeProvider}.
 *
 * @public
 */
export interface UnifiedThemeProviderProps {
    children: ReactNode;
    theme: UnifiedTheme;
    /** Optional override for the value written to the `data-theme-name` attribute. */
    themeName?: string;
}
/**
 * Provides themes for all Material UI versions supported by the provided unified theme.
 *
 * @public
 */
export declare function UnifiedThemeProvider(props: UnifiedThemeProviderProps): JSX.Element;
