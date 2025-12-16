import { PropsWithChildren, Component } from 'react';
import { AppContext } from '../app/types';
import { BackstagePlugin } from '../plugin';
type Props = PropsWithChildren<{
    app: AppContext;
    plugin: BackstagePlugin;
}>;
type State = {
    error: Error | undefined;
};
export declare class PluginErrorBoundary extends Component<Props, State> {
    static getDerivedStateFromError(error: Error): {
        error: Error;
    };
    state: State;
    handleErrorReset: () => void;
    render(): string | number | boolean | Iterable<import("react").ReactNode> | import("react/jsx-runtime").JSX.Element | null | undefined;
}
export {};
