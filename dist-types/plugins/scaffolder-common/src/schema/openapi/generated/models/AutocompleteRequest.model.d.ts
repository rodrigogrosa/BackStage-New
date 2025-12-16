/**
 * @public
 */
export interface AutocompleteRequest {
    context: {
        [key: string]: string;
    };
    token: string;
}
