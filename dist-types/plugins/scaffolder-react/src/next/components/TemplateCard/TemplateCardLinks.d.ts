import { IconComponent } from '@backstage/core-plugin-api';
import { TemplateEntityV1beta3 } from '@backstage/plugin-scaffolder-common';
/**
 * The Props for the {@link TemplateCardLinks} component
 * @alpha
 */
export interface TemplateCardLinksProps {
    template: TemplateEntityV1beta3;
    additionalLinks?: {
        icon: IconComponent;
        text: string;
        url: string;
    }[];
}
export declare const TemplateCardLinks: ({ template, additionalLinks, }: TemplateCardLinksProps) => import("react/jsx-runtime").JSX.Element;
