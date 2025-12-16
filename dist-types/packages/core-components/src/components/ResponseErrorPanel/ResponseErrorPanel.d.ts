import { ErrorPanelProps } from '../ErrorPanel';
export type ResponseErrorPanelClassKey = 'text' | 'divider';
/**
 * Renders a warning panel as the effect of a failed server request.
 *
 * @remarks
 * Has special treatment for ResponseError errors, to display rich
 * server-provided information about what happened.
 */
export declare function ResponseErrorPanel(props: ErrorPanelProps): import("react/jsx-runtime").JSX.Element;
