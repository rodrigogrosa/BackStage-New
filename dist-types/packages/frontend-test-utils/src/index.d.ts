/**
 * @packageDocumentation
 *
 * Contains utilities that can be used when testing frontend features such as extensions.
 */
export * from './apis';
export * from './app';
export { TestApiProvider, TestApiRegistry } from '@backstage/test-utils';
export type { TestApiProviderProps } from '@backstage/test-utils';
export { withLogCollector } from '@backstage/test-utils';
export { registerMswTestHooks } from '@backstage/test-utils';
