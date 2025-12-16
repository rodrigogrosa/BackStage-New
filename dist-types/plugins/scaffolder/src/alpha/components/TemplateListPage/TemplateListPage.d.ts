import { ComponentType } from 'react';
import { TemplateEntityV1beta3 } from '@backstage/plugin-scaffolder-common';
import { TemplateGroupFilter } from '@backstage/plugin-scaffolder-react';
/**
 * @alpha
 */
export type TemplateListPageProps = {
    TemplateCardComponent?: ComponentType<{
        template: TemplateEntityV1beta3;
    }>;
    groups?: TemplateGroupFilter[];
    templateFilter?: (entity: TemplateEntityV1beta3) => boolean;
    contextMenu?: {
        editor?: boolean;
        actions?: boolean;
        tasks?: boolean;
        templatingExtensions?: boolean;
    };
    headerOptions?: {
        pageTitleOverride?: string;
        title?: string;
        subtitle?: string;
    };
};
/**
 * @alpha
 */
export declare const TemplateListPage: (props: TemplateListPageProps) => import("react/jsx-runtime").JSX.Element;
