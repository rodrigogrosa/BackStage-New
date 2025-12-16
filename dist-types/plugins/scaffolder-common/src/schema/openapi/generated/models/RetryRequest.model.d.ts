/**
 * @public
 */
export interface RetryRequest {
    secrets?: {
        [key: string]: string;
    };
}
