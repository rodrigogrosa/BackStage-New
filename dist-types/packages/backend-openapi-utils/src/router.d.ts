import { Router } from 'express';
import { DocRequestMatcher, EndpointMap, EndpointMapRequestMatcher, RequiredDoc } from './types';
/**
 * Typed Express router based on an OpenAPI 3.1 spec.
 * @public
 */
export interface ApiRouter<Doc extends RequiredDoc> extends Router {
    get: DocRequestMatcher<Doc, this, 'get'>;
    post: DocRequestMatcher<Doc, this, 'post'>;
    all: DocRequestMatcher<Doc, this, 'all'>;
    put: DocRequestMatcher<Doc, this, 'put'>;
    delete: DocRequestMatcher<Doc, this, 'delete'>;
    patch: DocRequestMatcher<Doc, this, 'patch'>;
    options: DocRequestMatcher<Doc, this, 'options'>;
    head: DocRequestMatcher<Doc, this, 'head'>;
}
/**
 * @public
 */
export interface TypedRouter<GeneratedEndpointMap extends EndpointMap> extends Router {
    get: EndpointMapRequestMatcher<GeneratedEndpointMap, this, 'get'>;
    post: EndpointMapRequestMatcher<GeneratedEndpointMap, this, 'post'>;
    put: EndpointMapRequestMatcher<GeneratedEndpointMap, this, 'put'>;
    delete: EndpointMapRequestMatcher<GeneratedEndpointMap, this, '_delete'>;
}
