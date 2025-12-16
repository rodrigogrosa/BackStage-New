import { Link } from '@backstage/core-components';
import { ListTemplatingExtensionsResponse } from '@backstage/plugin-scaffolder-react';
import { ReactElement } from 'react';
import { scaffolderTranslationRef } from '../../translation';
import { Extension } from './navigation';
import { StyleClasses, TranslationMessages } from './types';
export declare const TemplateFilters: ({ t, classes, filters, baseLink, selectedItem, }: {
    t: TranslationMessages<typeof scaffolderTranslationRef>;
    classes: StyleClasses;
    filters: ListTemplatingExtensionsResponse["filters"];
    baseLink: ReactElement<Parameters<typeof Link>[0]>;
    selectedItem: Extension | null;
}) => import("react/jsx-runtime").JSX.Element;
