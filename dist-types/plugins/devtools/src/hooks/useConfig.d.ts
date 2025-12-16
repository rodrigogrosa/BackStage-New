import { ConfigInfo } from '@backstage/plugin-devtools-common';
export declare function useConfig(): {
    configInfo?: ConfigInfo;
    loading: boolean;
    error?: Error;
};
