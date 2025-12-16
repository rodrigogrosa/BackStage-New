import { ResponseErrorPanel } from '../ResponseErrorPanel';
import { ErrorPanelProps } from '../ErrorPanel';
declare const _default: {
    title: string;
    component: typeof ResponseErrorPanel;
};
export default _default;
export declare const Default: {
    (args: ErrorPanelProps): import("react/jsx-runtime").JSX.Element;
    args: {
        error: Error;
        defaultExpanded: boolean;
    };
};
export declare const WithTitle: {
    (args: ErrorPanelProps): import("react/jsx-runtime").JSX.Element;
    args: {
        error: Error;
        defaultExpanded: boolean;
        title: string;
    };
};
