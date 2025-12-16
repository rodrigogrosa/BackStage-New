import { Theme } from '@mui/material/styles';
import { BackstagePaletteAdditions, BackstageThemeAdditions } from '../base/types';
import { OverridesStyleRules } from '@mui/material/styles/overrides';
declare module '@mui/material/styles' {
    interface Palette extends BackstagePaletteAdditions {
    }
    interface PaletteOptions extends Partial<BackstagePaletteAdditions> {
    }
}
declare module '@mui/material/styles' {
    interface Theme extends BackstageThemeAdditions {
    }
    interface ThemeOptions extends Partial<BackstageThemeAdditions> {
    }
}
declare module '@mui/private-theming/defaultTheme' {
    interface DefaultTheme extends Theme {
    }
}
/**
 * Merge interface declarations into this type to register overrides for your components.
 *
 * @public
 * @example
 * ```ts
 * declare module '@backstage/theme' {
 *   interface OverrideComponentNameToClassKeys {
 *     MyComponent: 'root' | 'header';
 *   }
 * }
 * ```
 */
export interface OverrideComponentNameToClassKeys {
}
type BackstageComponentOverrides = {
    [TName in keyof OverrideComponentNameToClassKeys]?: {
        styleOverrides?: Partial<OverridesStyleRules<OverrideComponentNameToClassKeys[TName], TName, Theme>>;
    };
};
declare module '@mui/material/styles' {
    interface Components extends BackstageComponentOverrides {
    }
}
export {};
