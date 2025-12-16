/**
 * Common functionalities for the openapi-router plugin.
 *
 * @packageDocumentation
 */
import * as internal from './types';
export { internal };
export type { Request, Response, QueryParameters, HeaderParameters, CookieParameters, PathParameters, } from './utility';
export type { ApiRouter, TypedRouter } from './router';
export type { PathTemplate } from './types/common';
export { createValidatedOpenApiRouter, getOpenApiSpecRoute, createValidatedOpenApiRouterFromGeneratedEndpointMap, } from './stub';
