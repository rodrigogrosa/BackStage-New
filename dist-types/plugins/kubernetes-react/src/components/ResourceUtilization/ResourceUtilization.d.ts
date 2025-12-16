/**
 * Context for Pod Metrics
 *
 * @public
 */
export interface ResourceUtilizationProps {
    compressed?: boolean;
    title: string;
    usage: number | string;
    total: number | string;
    totalFormatted: string;
}
/**
 * Context for Pod Metrics
 *
 * @public
 */
export declare const ResourceUtilization: ({ compressed, title, usage, total, totalFormatted, }: ResourceUtilizationProps) => import("react/jsx-runtime").JSX.Element;
