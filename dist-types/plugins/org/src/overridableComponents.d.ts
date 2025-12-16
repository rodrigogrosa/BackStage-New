import { Overrides } from '@material-ui/core/styles/overrides';
import { StyleRules } from '@material-ui/core/styles/withStyles';
import { ComponentsGridClassKey, MemberComponentClassKey, MembersListCardClassKey, OwnershipCardClassKey, UserProfileCardClassKey } from './components';
/** @public */
export type CatalogReactComponentsNameToClassKey = {
    PluginOrgMemberComponent: MemberComponentClassKey;
    PluginOrgMembersListCardComponent: MembersListCardClassKey;
    PluginOrgOwnershipCard: OwnershipCardClassKey;
    PluginOrgComponentsGrid: ComponentsGridClassKey;
    PluginOrgUserProfileCard: UserProfileCardClassKey;
};
/** @public */
export type BackstageOverrides = Overrides & {
    [Name in keyof CatalogReactComponentsNameToClassKey]?: Partial<StyleRules<CatalogReactComponentsNameToClassKey[Name]>>;
};
declare module '@backstage/theme' {
    interface OverrideComponentNameToClassKeys extends CatalogReactComponentsNameToClassKey {
    }
}
