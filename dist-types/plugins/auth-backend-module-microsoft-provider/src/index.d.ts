/**
 * The gitlab-provider backend module for the auth plugin.
 *
 * @packageDocumentation
 */
export { microsoftAuthenticator } from './authenticator';
export { authModuleMicrosoftProvider as default } from './module';
export { microsoftSignInResolvers } from './resolvers';
export * from './deprecated';
