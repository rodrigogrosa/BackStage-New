type ContextMenuProps = {
    cancelEnabled?: boolean;
    canRetry: boolean;
    isRetryableTask: boolean;
    logsVisible?: boolean;
    buttonBarVisible?: boolean;
    onRetry?: () => void;
    onStartOver?: () => void;
    onToggleLogs?: (state: boolean) => void;
    onToggleButtonBar?: (state: boolean) => void;
    taskId?: string;
    isCancelButtonDisabled: boolean;
    onCancel: () => void;
};
export declare const ContextMenu: (props: ContextMenuProps) => import("react/jsx-runtime").JSX.Element;
export {};
