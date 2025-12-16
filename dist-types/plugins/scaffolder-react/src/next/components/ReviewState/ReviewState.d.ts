import { JsonObject } from '@backstage/types';
import { ParsedTemplateSchema } from '../../hooks/useTemplateSchema';
/**
 * The props for the {@link ReviewState} component.
 * @alpha
 */
export type ReviewStateProps = {
    schemas: ParsedTemplateSchema[];
    formState: JsonObject;
};
/**
 * The component used by the {@link Stepper} to render the review step.
 * @alpha
 */
export declare const ReviewState: (props: ReviewStateProps) => import("react/jsx-runtime").JSX.Element;
