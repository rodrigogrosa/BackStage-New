import { ExternalTokenHandler } from './types';
/**
 * Creates an external token handler with the provided implementation.
 *
 * This helper function simplifies the creation of external token handlers by
 * providing type safety and a consistent API. External token handlers are used
 * to validate tokens from external systems that need to authenticate with Backstage.
 *
 * See {@link https://backstage.io/docs/auth/service-to-service-auth#adding-custom-externaltokenhandler | the service-to-service auth docs}
 * for more information about implementing custom external token handlers.
 *
 * @public
 * @param handler - The external token handler implementation with type, initialize, and verifyToken methods
 * @returns The same handler instance, typed as ExternalTokenHandler<TContext>
 *
 * @example
 * ```ts
 * const customHandler = createExternalTokenHandler({
 *   type: 'custom',
 *   initialize({ options }) {
 *     return { apiKey: options.getString('apiKey') };
 *   },
 *   async verifyToken(token, context) {
 *     // Custom validation logic here
 *     return { subject: 'custom:user' };
 *   },
 * });
 * ```
 */
export declare function createExternalTokenHandler<TContext>(handler: ExternalTokenHandler<TContext>): ExternalTokenHandler<TContext>;
