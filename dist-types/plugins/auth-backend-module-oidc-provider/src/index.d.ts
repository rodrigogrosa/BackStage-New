/**
 * The oidc-provider backend module for the auth plugin.
 *
 * @packageDocumentation
 */
export { oidcAuthenticator } from './authenticator';
export type { OidcAuthResult } from './authenticator';
export { authModuleOidcProvider as default } from './module';
export { oidcSignInResolvers } from './resolvers';
