/**
 * Component definition for Button
 * @public
 */
export declare const ButtonDefinition: {
    readonly classNames: {
        readonly root: "bui-Button";
        readonly content: "bui-ButtonContent";
        readonly spinner: "bui-ButtonSpinner";
    };
    readonly dataAttributes: {
        readonly size: readonly ["small", "medium", "large"];
        readonly variant: readonly ["primary", "secondary", "tertiary"];
        readonly loading: readonly [true, false];
    };
};
