import { PropsWithChildren } from 'react';
/**
 * The Context Provider that holds the state for the secrets.
 * @public
 */
export declare const SecretsContextProvider: (props: PropsWithChildren<{
    initialSecrets?: Record<string, string>;
}>) => import("react/jsx-runtime").JSX.Element;
/**
 * The return type from the useTemplateSecrets hook.
 * @public
 */
export interface ScaffolderUseTemplateSecrets {
    setSecrets: (input: Record<string, string>) => void;
    secrets: Record<string, string>;
}
/**
 * Hook to access the secrets context to be able to set secrets that are
 * passed to the Scaffolder backend.
 * @public
 */
export declare const useTemplateSecrets: () => ScaffolderUseTemplateSecrets;
