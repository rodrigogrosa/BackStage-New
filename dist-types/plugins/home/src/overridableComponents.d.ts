import { Overrides } from '@material-ui/core/styles/overrides';
import { StyleRules } from '@material-ui/core/styles/withStyles';
import { FeaturedDocsCardClassKey } from './homePageComponents/FeaturedDocsCard';
/** @public */
export type CatalogReactComponentsNameToClassKey = {
    HomeFeaturedDocsCard: FeaturedDocsCardClassKey;
};
/** @public */
export type BackstageOverrides = Overrides & {
    [Name in keyof CatalogReactComponentsNameToClassKey]?: Partial<StyleRules<CatalogReactComponentsNameToClassKey[Name]>>;
};
declare module '@backstage/theme' {
    interface OverrideComponentNameToClassKeys extends CatalogReactComponentsNameToClassKey {
    }
}
