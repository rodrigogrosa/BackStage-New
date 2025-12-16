import { Overrides } from '@material-ui/core/styles/overrides';
import { StyleRules } from '@material-ui/core/styles/withStyles';
import { PluginHomeContentModalClassKey } from './components/ContentModal';
/** @public */
export type PluginHomeComponentsNameToClassKey = {
    PluginHomeContentModal: PluginHomeContentModalClassKey;
};
/** @public */
export type BackstageOverrides = Overrides & {
    [Name in keyof PluginHomeComponentsNameToClassKey]?: Partial<StyleRules<PluginHomeComponentsNameToClassKey[Name]>>;
};
declare module '@backstage/theme' {
    interface OverrideComponentNameToClassKeys extends PluginHomeComponentsNameToClassKey {
    }
}
