import { FieldExtensionOptions } from '@backstage/plugin-scaffolder-react';
/** @public */
export type ScaffolderCustomFieldExplorerClassKey = 'root' | 'controls' | 'fieldForm' | 'preview';
export declare const CustomFieldExplorer: ({ customFieldExtensions, }: {
    customFieldExtensions?: FieldExtensionOptions<any, any>[];
}) => import("react/jsx-runtime").JSX.Element;
