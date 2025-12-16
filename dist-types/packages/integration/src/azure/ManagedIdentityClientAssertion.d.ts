export type ManagedIdentityClientAssertionOptions = {
    clientId?: string;
};
/**
 * Class representing a Managed Identity Client Assertion.
 * This class is responsible for obtaining a signed client assertion using Azure Managed Identity.
 */
export declare class ManagedIdentityClientAssertion {
    private credential;
    private clientAssertion?;
    /**
     * Creates an instance of ManagedIdentityClientAssertion.
     * @param options - Optional parameters for the ManagedIdentityClientAssertion.
     *                  - clientId: The client ID of the managed identity. If not provided, 'system-assigned' is used.
     */
    constructor(options?: ManagedIdentityClientAssertionOptions);
    /**
     * Gets a signed client assertion.
     * If a valid client assertion is already cached which doesn't expire soon, it returns the cached assertion.
     * Otherwise, it obtains a new access token and creates a new client assertion.
     * @returns A promise that resolves to the signed client assertion.
     */
    getSignedAssertion(): Promise<string>;
}
