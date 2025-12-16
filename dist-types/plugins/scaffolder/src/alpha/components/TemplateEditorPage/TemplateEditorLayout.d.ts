import { ReactNode } from 'react';
import { WithStyles } from '@material-ui/core/styles';
export declare const TemplateEditorLayout: import("react").ComponentType<Pick<{
    classes: import("@material-ui/styles").ClassNameMap<string>;
} & {
    children?: ReactNode | undefined;
}, "children"> & import("@material-ui/styles").StyledComponentProps<"root">>;
export declare const TemplateEditorLayoutToolbar: import("react").ComponentType<Pick<{
    classes: import("@material-ui/styles").ClassNameMap<string>;
} & {
    children?: ReactNode | undefined;
}, "children"> & import("@material-ui/styles").StyledComponentProps<"root">>;
export declare const TemplateEditorLayoutBrowser: import("react").ComponentType<Pick<{
    classes: import("@material-ui/styles").ClassNameMap<string>;
} & {
    children?: ReactNode | undefined;
}, "children"> & import("@material-ui/styles").StyledComponentProps<"root">>;
export declare const TemplateEditorLayoutFiles: import("react").ComponentType<Pick<{
    classes: import("@material-ui/styles").ClassNameMap<string>;
} & {
    children?: ReactNode | undefined;
}, "children"> & import("@material-ui/styles").StyledComponentProps<"root">>;
export declare const TemplateEditorLayoutPreview: import("react").ComponentType<Pick<{
    classes: import("@material-ui/styles").ClassNameMap<string>;
} & {
    children?: ReactNode | undefined;
}, "children"> & import("@material-ui/styles").StyledComponentProps<"root" | "scroll">>;
export declare const TemplateEditorLayoutConsole: import("react").ComponentType<Pick<{
    classes: import("@material-ui/styles").ClassNameMap<string>;
} & {
    children?: ReactNode | undefined;
}, "children"> & import("@material-ui/styles").StyledComponentProps<"root">>;
export declare const TemplateEditorPanelResizeHandle: import("react").ComponentType<Pick<{
    classes: WithStyles["classes"];
}, never> & import("@material-ui/styles").StyledComponentProps<"root">>;
export declare function TemplateEditorPanels({ files, preview, autoSaveId, }: {
    files: ReactNode;
    preview: ReactNode;
    autoSaveId?: string;
}): import("react/jsx-runtime").JSX.Element;
