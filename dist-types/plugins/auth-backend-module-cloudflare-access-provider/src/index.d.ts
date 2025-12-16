/**
 * The Cloudflare Access provider backend module for the auth plugin.
 *
 * @packageDocumentation
 */
export { createCloudflareAccessAuthenticator } from './authenticator';
export { authModuleCloudflareAccessProvider as default } from './module';
export { cloudflareAccessSignInResolvers } from './resolvers';
export { type CloudflareAccessClaims, type CloudflareAccessGroup, type CloudflareAccessIdentityProfile, type CloudflareAccessResult, } from './types';
