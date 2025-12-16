/**
 * @public
 */
export interface TemplateGlobalFunctionSchema {
    arguments?: Array<{
        [key: string]: any;
    }>;
    /**
     * A type representing all allowed JSON object values.
     */
    output?: {
        [key: string]: any;
    };
}
