import { ReaderFactory } from './lib';
/**
 * @public
 * A non-singleton reference to URL Reader factory services.
 *
 * @example
 * Creating a service factory implementation for a Custom URL Reader.
 * ```ts
 * createServiceFactory({
 *   service: urlReaderFactoriesServiceRef,
 *   deps: {},
 *   async factory() {
 *     return CustomUrlReader.factory;
 *   },
 * });
 * ```
 */
export declare const urlReaderFactoriesServiceRef: import("@backstage/backend-plugin-api").ServiceRef<ReaderFactory, "plugin", "multiton">;
/**
 * Reading content from external systems.
 *
 * See {@link @backstage/code-plugin-api#UrlReaderService}
 * and {@link https://backstage.io/docs/backend-system/core-services/url-reader | the service docs}
 * for more information.
 *
 * @public
 */
export declare const urlReaderServiceFactory: import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").UrlReaderService, "plugin", "singleton">;
