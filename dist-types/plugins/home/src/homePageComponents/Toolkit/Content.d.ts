import { Tool } from './Context';
/**
 * A component to display a list of tools for the user.
 *
 * @public
 */
export declare const Content: (props: ToolkitContentProps) => import("react/jsx-runtime").JSX.Element;
/**
 * Props for Toolkit Content component.
 *
 * @public
 */
export type ToolkitContentProps = {
    tools: Tool[];
};
