/**
 * The pinniped-provider backend module for the auth plugin.
 *
 * @packageDocumentation
 */
export { pinnipedAuthenticator, PinnipedStrategyCache } from './authenticator';
export { authModulePinnipedProvider as default } from './module';
export * from './deprecated';
