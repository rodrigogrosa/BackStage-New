import { JsonObject } from '@backstage/types';
import { LayoutOptions, FieldExtensionOptions, FormProps } from '@backstage/plugin-scaffolder-react';
interface TemplateEditorFormProps {
    content?: string;
    /** Setting this to true will cause the content to be parsed as if it is the template entity spec */
    contentIsSpec?: boolean;
    setErrorText: (errorText?: string) => void;
    onDryRun?: (data: JsonObject) => Promise<void>;
    fieldExtensions?: FieldExtensionOptions<any, any>[];
    layouts?: LayoutOptions[];
    formProps?: FormProps;
}
/** Shows the a template form that is parsed from the provided content */
export declare function TemplateEditorForm(props: TemplateEditorFormProps): import("react/jsx-runtime").JSX.Element;
export declare namespace TemplateEditorForm {
    var DirectoryEditorDryRun: typeof TemplateEditorFormDirectoryEditorDryRun;
}
/** A version of the TemplateEditorForm that is connected to the DirectoryEditor and DryRun contexts */
export declare function TemplateEditorFormDirectoryEditorDryRun(props: Pick<TemplateEditorFormProps, 'setErrorText' | 'fieldExtensions' | 'layouts' | 'formProps'>): import("react/jsx-runtime").JSX.Element | null;
export {};
