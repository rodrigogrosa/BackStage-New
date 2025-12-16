/**
 * View on an incoming request that has to be validated.
 *
 * @public
 */
export interface RequestDetails {
    /**
     * Request body. JSON payloads have been parsed already.
     */
    body: unknown;
    /**
     * Key-value pairs of header names and values. Header names are lower-cased.
     */
    headers: Record<string, string | string[] | undefined>;
    /**
     * Raw request details.
     */
    raw: {
        /**
         * Raw request body (buffer).
         */
        body: Buffer;
        /**
         * Encoding of the raw request body.
         * Can be used to decode the raw request body like `raw.body.toString(raw.encoding)`.
         */
        encoding: BufferEncoding;
    };
}
