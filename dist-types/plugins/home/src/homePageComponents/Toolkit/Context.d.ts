import { ReactNode } from 'react';
/** @public */
export type Tool = {
    label: string;
    url: string;
    icon: ReactNode;
};
type ToolkitContextValue = {
    tools: Tool[];
};
declare const Context: import("react").Context<ToolkitContextValue | undefined>;
export declare const ContextProvider: (props: {
    children: JSX.Element;
    tools: Tool[];
}) => import("react/jsx-runtime").JSX.Element;
export declare const useToolkit: () => ToolkitContextValue | undefined;
export default Context;
