import type { ComponentDefinition } from '../types';
/**
 * React hook to get class names and data attributes for a component with responsive support
 * @param componentDefinition - The component's definition object
 * @param props - All component props
 * @returns Object with classNames, dataAttributes, utilityClasses, style, and cleanedProps
 */
export declare function useStyles<T extends ComponentDefinition, P extends Record<string, any> = Record<string, any>>(componentDefinition: T, props?: P): {
    classNames: T['classNames'];
    dataAttributes: Record<string, string>;
    utilityClasses: string;
    style: React.CSSProperties;
    cleanedProps: P;
};
