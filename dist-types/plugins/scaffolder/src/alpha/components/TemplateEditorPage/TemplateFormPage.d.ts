import { FormProps, LayoutOptions, FieldExtensionOptions } from '@backstage/plugin-scaffolder-react';
interface TemplateFormPageProps {
    layouts?: LayoutOptions[];
    formProps?: FormProps;
    fieldExtensions?: FieldExtensionOptions<any, any>[];
    defaultPreviewTemplate?: string;
}
export declare function TemplateFormPage(props: TemplateFormPageProps): import("react/jsx-runtime").JSX.Element;
export {};
