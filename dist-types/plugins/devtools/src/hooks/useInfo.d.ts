import { DevToolsInfo } from '@backstage/plugin-devtools-common';
export declare function useInfo(): {
    about?: DevToolsInfo;
    loading: boolean;
    error?: Error;
};
