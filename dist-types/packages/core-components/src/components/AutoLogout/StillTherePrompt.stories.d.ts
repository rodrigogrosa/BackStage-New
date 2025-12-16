import { StillTherePromptProps } from './StillTherePrompt';
declare const _default: {
    title: string;
    component: (props: StillTherePromptProps) => import("react/jsx-runtime").JSX.Element;
};
export default _default;
export declare const Open: {
    (args: StillTherePromptProps): import("react/jsx-runtime").JSX.Element;
    args: {
        idleTimer: {
            getRemainingTime: () => number;
            activate: () => void;
        };
        promptTimeoutMillis: number;
        remainingTime: number;
        setRemainingTime: () => void;
        open: boolean;
        setOpen: () => void;
    };
};
export declare const NotOpen: {
    (args: StillTherePromptProps): import("react/jsx-runtime").JSX.Element;
    args: {
        idleTimer: {
            getRemainingTime: () => number;
            activate: () => void;
        };
        promptTimeoutMillis: number;
        remainingTime: number;
        setRemainingTime: () => void;
        open: boolean;
        setOpen: () => void;
    };
};
