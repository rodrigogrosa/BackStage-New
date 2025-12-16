declare namespace _exports {
    export { FixerValues };
}
declare const _exports: import("eslint").Rule.RuleModule;
export = _exports;
type FixerValues = {
    value: string;
    alias?: string | undefined;
    componentValue?: string | undefined;
    componentAlias?: string | undefined;
    emitComponent: boolean;
    emitProp: boolean;
};
