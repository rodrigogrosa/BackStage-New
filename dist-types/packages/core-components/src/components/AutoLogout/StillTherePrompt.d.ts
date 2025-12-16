import { IIdleTimer } from 'react-idle-timer';
export interface StillTherePromptProps {
    idleTimer: IIdleTimer;
    promptTimeoutMillis: number;
    remainingTime: number;
    setRemainingTime: (amount: number) => void;
    open: boolean;
    setOpen: (value: boolean) => void;
}
export declare const StillTherePrompt: (props: StillTherePromptProps) => import("react/jsx-runtime").JSX.Element;
