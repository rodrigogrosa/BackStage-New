import { Overrides } from '@material-ui/core/styles/overrides';
import { StyleRules } from '@material-ui/core/styles/withStyles';
import { ScaffolderTemplateEditorClassKey } from './alpha/components/TemplateEditorPage/TemplateEditor';
import { ScaffolderTemplateFormPreviewerClassKey } from './alpha/components/TemplateEditorPage/TemplateFormPreviewer';
import { ScaffolderCustomFieldExplorerClassKey } from './alpha/components/TemplateEditorPage/CustomFieldExplorer';
/** @public */
export type ScaffolderReactComponentsNameToClassKey = {
    ScaffolderTemplateEditor: ScaffolderTemplateEditorClassKey;
    ScaffolderTemplateFormPreviewer: ScaffolderTemplateFormPreviewerClassKey;
    ScaffolderCustomFieldExplorer: ScaffolderCustomFieldExplorerClassKey;
};
/** @public */
export type BackstageOverrides = Overrides & {
    [Name in keyof ScaffolderReactComponentsNameToClassKey]?: Partial<StyleRules<ScaffolderReactComponentsNameToClassKey[Name]>>;
};
declare module '@backstage/theme' {
    interface OverrideComponentNameToClassKeys extends ScaffolderReactComponentsNameToClassKey {
    }
}
