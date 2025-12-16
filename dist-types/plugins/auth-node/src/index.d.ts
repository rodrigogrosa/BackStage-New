/**
 * Common functionality and types for the Backstage auth plugin.
 *
 * @packageDocumentation
 */
export * from './extensions';
export * from './flow';
export * from './identity';
export * from './oauth';
export * from './passport';
export * from './proxy';
export * from './sign-in';
export type { AuthProviderConfig, AuthProviderFactory, AuthProviderRouteHandlers, AuthResolverCatalogUserQuery, AuthResolverContext, BackstageIdentityResponse, BackstageSignInResult, BackstageUserIdentity, ClientAuthResponse, CookieConfigurer, ProfileInfo, ProfileTransform, SignInInfo, SignInResolver, TokenParams, AuthOwnershipResolver, } from './types';
export { tokenTypes } from './types';
