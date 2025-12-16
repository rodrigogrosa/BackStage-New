import { ScaffolderTaskStatus } from '@backstage/plugin-scaffolder-react';
type TaskStep = {
    id: string;
    name: string;
    status: ScaffolderTaskStatus;
    startedAt?: string;
    endedAt?: string;
};
export declare const TaskStatusStepper: import("react").MemoExoticComponent<(props: {
    steps: TaskStep[];
    currentStepId: string | undefined;
    onUserStepChange: (id: string) => void;
    classes?: {
        root?: string;
    };
}) => import("react/jsx-runtime").JSX.Element>;
export {};
