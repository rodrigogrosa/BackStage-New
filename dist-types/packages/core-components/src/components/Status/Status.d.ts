import { PropsWithChildren } from 'react';
export type StatusClassKey = 'status' | 'ok' | 'warning' | 'error' | 'pending' | 'running' | 'aborted';
export declare function StatusOK(props: PropsWithChildren<{}>): import("react/jsx-runtime").JSX.Element;
export declare function StatusWarning(props: PropsWithChildren<{}>): import("react/jsx-runtime").JSX.Element;
export declare function StatusError(props: PropsWithChildren<{}>): import("react/jsx-runtime").JSX.Element;
export declare function StatusPending(props: PropsWithChildren<{}>): import("react/jsx-runtime").JSX.Element;
export declare function StatusRunning(props: PropsWithChildren<{}>): import("react/jsx-runtime").JSX.Element;
export declare function StatusAborted(props: PropsWithChildren<{}>): import("react/jsx-runtime").JSX.Element;
