import { AuthProviderFactory } from '../types';
/** @public */
export interface AuthProviderRegistrationOptions {
    providerId: string;
    factory: AuthProviderFactory;
}
/** @public */
export interface AuthProvidersExtensionPoint {
    registerProvider(options: AuthProviderRegistrationOptions): void;
}
/** @public */
export declare const authProvidersExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<AuthProvidersExtensionPoint>;
