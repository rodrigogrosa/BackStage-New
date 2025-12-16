/**
 * Common functionality used by cli, backend, and create-app
 *
 * @packageDocumentation
 */
export { findPaths, BACKSTAGE_JSON } from './paths';
export { isChildPath } from './isChildPath';
export type { Paths, ResolveFunc } from './paths';
export { bootstrapEnvProxyAgents } from './proxyBootstrap';
export { run, runOutput, runCheck, type RunChildProcess, type RunOptions, type RunOnOutput, } from './run';
export { ExitCodeError } from './errors';
