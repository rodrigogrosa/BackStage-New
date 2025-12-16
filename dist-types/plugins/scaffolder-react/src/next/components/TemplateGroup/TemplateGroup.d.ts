import { TemplateEntityV1beta3 } from '@backstage/plugin-scaffolder-common';
import { ReactNode, ComponentType } from 'react';
import { TemplateCardProps } from '../TemplateCard';
import { IconComponent } from '@backstage/core-plugin-api';
/**
 * The props for the {@link TemplateGroup} component.
 * @alpha
 */
export interface TemplateGroupProps {
    templates: {
        template: TemplateEntityV1beta3;
        additionalLinks?: {
            icon: IconComponent;
            text: string;
            url: string;
        }[];
    }[];
    onSelected: (template: TemplateEntityV1beta3) => void;
    title: ReactNode;
    components?: {
        CardComponent?: ComponentType<TemplateCardProps>;
    };
}
/**
 * The `TemplateGroup` component is used to display a group of templates with a title.
 * @alpha
 */
export declare const TemplateGroup: (props: TemplateGroupProps) => import("react/jsx-runtime").JSX.Element | null;
