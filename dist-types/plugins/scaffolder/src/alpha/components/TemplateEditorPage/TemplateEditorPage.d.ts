import { FormProps, FieldExtensionOptions, type LayoutOptions } from '@backstage/plugin-scaffolder-react';
interface TemplatePageProps {
    defaultPreviewTemplate?: string;
    fieldExtensions?: FieldExtensionOptions<any, any>[];
    layouts?: LayoutOptions[];
    formProps?: FormProps;
}
export declare function TemplateEditorPage(props: TemplatePageProps): import("react/jsx-runtime").JSX.Element;
export {};
