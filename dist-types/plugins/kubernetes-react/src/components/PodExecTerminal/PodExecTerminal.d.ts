import '@xterm/xterm/css/xterm.css';
import { ClusterAttributes } from '@backstage/plugin-kubernetes-common';
/**
 * Props drilled down to the PodExecTerminal component
 *
 * @public
 */
export interface PodExecTerminalProps {
    cluster: ClusterAttributes;
    containerName: string;
    podName: string;
    podNamespace: string;
}
/**
 * Executes a `/bin/sh` process in the given pod's container and opens a terminal connected to it
 *
 * @public
 */
export declare const PodExecTerminal: (props: PodExecTerminalProps) => import("react/jsx-runtime").JSX.Element;
