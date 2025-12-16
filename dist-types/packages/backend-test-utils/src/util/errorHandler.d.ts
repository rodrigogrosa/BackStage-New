/**
 * A mock for error handler middleware that can be used in router tests.
 * @public
 *
 * @example
 * ```ts
 * const app = express();
 * app.use(mockErrorHandler());
 * ```
 */
export declare function mockErrorHandler(_options?: {}, ..._args: never[]): import("express").ErrorRequestHandler<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>;
