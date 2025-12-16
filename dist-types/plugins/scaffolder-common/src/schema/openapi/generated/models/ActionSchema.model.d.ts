/**
 * @public
 */
export interface ActionSchema {
    /**
     * A type representing all allowed JSON object values.
     */
    input?: {
        [key: string]: any;
    };
    /**
     * A type representing all allowed JSON object values.
     */
    output?: {
        [key: string]: any;
    };
}
