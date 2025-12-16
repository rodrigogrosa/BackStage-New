type ArgOptions = {
    option: string[];
    select?: string;
    skipInstall: boolean;
    private?: boolean;
    npmRegistry?: string;
    scope?: string;
    license?: string;
    baseVersion?: string;
};
declare const _default: (opts: ArgOptions) => Promise<void>;
export default _default;
