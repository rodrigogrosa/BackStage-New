import { SignInPageProps } from '@backstage/core-plugin-api';
import { ComponentType, ReactNode } from 'react';
import { IdentityProviders, SignInProviderConfig } from './types';
type CommonSignInPageProps = SignInPageProps & {
    /**
     * Error component to be rendered instead of the default error panel in case
     * sign in fails.
     */
    ErrorComponent?: ComponentType<{
        error?: Error;
    }>;
};
type MultiSignInPageProps = CommonSignInPageProps & {
    providers: IdentityProviders;
    title?: string;
    titleComponent?: ReactNode;
    align?: 'center' | 'left';
};
type SingleSignInPageProps = CommonSignInPageProps & {
    provider: SignInProviderConfig;
    auto?: boolean;
};
export type Props = MultiSignInPageProps | SingleSignInPageProps;
export declare const MultiSignInPage: ({ onSignInSuccess, providers, title, titleComponent, align, }: MultiSignInPageProps) => import("react/jsx-runtime").JSX.Element;
export declare const SingleSignInPage: ({ provider, auto, onSignInSuccess, ErrorComponent, }: SingleSignInPageProps) => import("react/jsx-runtime").JSX.Element;
export declare function SignInPage(props: Props): import("react/jsx-runtime").JSX.Element;
export {};
