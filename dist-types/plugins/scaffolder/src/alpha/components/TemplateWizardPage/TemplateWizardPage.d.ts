import { ComponentType } from 'react';
import { type LayoutOptions, FormProps, FieldExtensionOptions, ReviewStepProps } from '@backstage/plugin-scaffolder-react';
/**
 * @alpha
 */
export type TemplateWizardPageProps = {
    customFieldExtensions: FieldExtensionOptions<any, any>[];
    components?: {
        ReviewStepComponent?: ComponentType<ReviewStepProps>;
    };
    layouts?: LayoutOptions[];
    formProps?: FormProps;
    headerOptions?: {
        pageTitleOverride?: string;
        title?: string;
        subtitle?: string;
    };
};
export declare const TemplateWizardPage: (props: TemplateWizardPageProps) => import("react/jsx-runtime").JSX.Element;
