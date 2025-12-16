/**
 * Module for the events-backend plugin,
 * registering an HTTP POST ingress with request validator
 * which verifies the webhook token based on a secret.
 *
 * Registers the `GitlabEventRouter`.
 *
 * @public
 */
declare const _default: import("@backstage/backend-plugin-api").BackendFeature;
export default _default;
