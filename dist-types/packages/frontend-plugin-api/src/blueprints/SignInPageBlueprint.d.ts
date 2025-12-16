import { ComponentType, ReactNode } from 'react';
import { IdentityApi } from '../apis';
/**
 * Props for the `SignInPage` component.
 *
 * @public
 */
export type SignInPageProps = {
    /**
     * Set the IdentityApi on successful sign-in. This should only be called once.
     */
    onSignInSuccess(identityApi: IdentityApi): void;
    /**
     * The children to render.
     */
    children?: ReactNode;
};
/**
 * Creates an extension that replaces the sign in page.
 *
 * @public
 */
export declare const SignInPageBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "sign-in-page";
    params: {
        loader: () => Promise<ComponentType<SignInPageProps>>;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<ComponentType<SignInPageProps>, "core.sign-in-page.component", {}>;
    inputs: {};
    config: {};
    configInput: {};
    dataRefs: {
        component: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<ComponentType<SignInPageProps>, "core.sign-in-page.component", {}>;
    };
}>;
