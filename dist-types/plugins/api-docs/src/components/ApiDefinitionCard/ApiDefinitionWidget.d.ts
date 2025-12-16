import { ReactElement } from 'react';
/** @public */
export type ApiDefinitionWidget = {
    type: string;
    title: string;
    component: (definition: string) => ReactElement;
    rawLanguage?: string;
};
/** @public */
export declare function defaultDefinitionWidgets(): ApiDefinitionWidget[];
