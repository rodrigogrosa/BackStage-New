import { Link } from '@backstage/core-components';
import { ListTemplatingExtensionsResponse } from '@backstage/plugin-scaffolder-react';
import { ClassNameMap } from '@material-ui/core/styles/withStyles';
import { ReactElement } from 'react';
import { scaffolderTranslationRef } from '../../translation';
import { Extension } from './navigation';
import { TranslationMessages } from './types';
export declare const TemplateGlobalFunctions: ({ classes, functions, t, baseLink, selectedItem, }: {
    classes: ClassNameMap;
    functions: ListTemplatingExtensionsResponse["globals"]["functions"];
    t: TranslationMessages<typeof scaffolderTranslationRef>;
    baseLink: ReactElement<Parameters<typeof Link>[0]>;
    selectedItem: Extension | null;
}) => import("react/jsx-runtime").JSX.Element;
export declare const TemplateGlobalValues: ({ classes, t, values, baseLink, selectedItem, }: {
    classes: ClassNameMap;
    t: TranslationMessages<typeof scaffolderTranslationRef>;
    values: ListTemplatingExtensionsResponse["globals"]["values"];
    baseLink: ReactElement<Parameters<typeof Link>[0]>;
    selectedItem: Extension | null;
}) => import("react/jsx-runtime").JSX.Element;
