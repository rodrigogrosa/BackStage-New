import { ComponentType, PropsWithChildren } from 'react';
import { FormProps, ReviewStepProps, TemplateGroupFilter } from '@backstage/plugin-scaffolder-react';
import { ScaffolderTaskOutput } from '@backstage/plugin-scaffolder-react';
import { TemplateEntityV1beta3 } from '@backstage/plugin-scaffolder-common';
import { TemplateListPageProps, TemplateWizardPageProps } from '@backstage/plugin-scaffolder/alpha';
/**
 * The Props for the Scaffolder Router
 *
 * @public
 */
export type RouterProps = {
    components?: {
        ReviewStepComponent?: ComponentType<ReviewStepProps>;
        TemplateCardComponent?: ComponentType<{
            template: TemplateEntityV1beta3;
        }>;
        TaskPageComponent?: ComponentType<PropsWithChildren<{}>>;
        EXPERIMENTAL_TemplateOutputsComponent?: ComponentType<{
            output?: ScaffolderTaskOutput;
        }>;
        EXPERIMENTAL_TemplateListPageComponent?: ComponentType<TemplateListPageProps>;
        EXPERIMENTAL_TemplateWizardPageComponent?: ComponentType<TemplateWizardPageProps>;
    };
    groups?: TemplateGroupFilter[];
    templateFilter?: (entity: TemplateEntityV1beta3) => boolean;
    headerOptions?: {
        pageTitleOverride?: string;
        title?: string;
        subtitle?: string;
    };
    defaultPreviewTemplate?: string;
    formProps?: FormProps;
    contextMenu?: {
        /** Whether to show a link to the template editor */
        editor?: boolean;
        /** Whether to show a link to the actions documentation */
        actions?: boolean;
        /** Whether to show a link to the tasks page */
        tasks?: boolean;
        /** Whether to show a link to the create page (on /create subroutes) */
        create?: boolean;
        /** Whether to show a link to the templating extensions page */
        templatingExtensions?: boolean;
    };
};
/**
 * The Scaffolder Router
 *
 * @public
 */
export declare const Router: (props: PropsWithChildren<RouterProps>) => import("react/jsx-runtime").JSX.Element;
