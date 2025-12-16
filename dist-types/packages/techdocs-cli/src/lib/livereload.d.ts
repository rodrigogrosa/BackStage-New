import http from 'http';
/**
 * Extract livereload parameters from mkdocs HTML and inject them as a custom element.
 * The injected element will later be read by the frontend addon even after DOM sanitization.
 *
 * Note:
 * - we don't add to <head> because of DomPurify sanitization.
 * - we add close to the body opening to avoid reading too far into the body.
 * - we should use streamed injection to improve performance.
 */
export declare function injectLivereloadParameters(html: string): string;
/**
 * Proxies a mkdocs HTML response, injecting livereload parameters into the HTML body.
 */
export declare function proxyHtmlWithLivereloadInjection(options: {
    request: http.IncomingMessage;
    response: http.ServerResponse;
    mkdocsTargetAddress: string;
    proxyEndpoint: string;
    onError: (error: Error) => void;
}): void;
/**
 * Proxies mkdocs livereload long-polling requests, mapping the CLI path to mkdocs path.
 */
export declare function proxyMkdocsLivereload(options: {
    request: http.IncomingMessage;
    response: http.ServerResponse;
    mkdocsTargetAddress: string;
    onError: (error: Error) => void;
}): void;
