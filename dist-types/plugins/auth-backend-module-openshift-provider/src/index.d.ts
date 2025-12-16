/**
 * The openshift-provider backend module for the auth plugin.
 *
 * @packageDocumentation
 */
export { openshiftAuthenticator, type OpenShiftAuthenticatorContext, } from './authenticator';
export { authModuleOpenshiftProvider as default } from './module';
