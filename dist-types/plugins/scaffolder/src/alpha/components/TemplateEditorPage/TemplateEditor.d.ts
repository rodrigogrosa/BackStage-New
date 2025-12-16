import type { FormProps, LayoutOptions, FieldExtensionOptions } from '@backstage/plugin-scaffolder-react';
/** @public */
export type ScaffolderTemplateEditorClassKey = 'root' | 'toolbar' | 'browser' | 'editor' | 'preview' | 'results';
export declare const TemplateEditor: (props: {
    layouts?: LayoutOptions[];
    formProps?: FormProps;
    fieldExtensions?: FieldExtensionOptions<any, any>[];
}) => import("react/jsx-runtime").JSX.Element;
