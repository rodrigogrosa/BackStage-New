import type { V1Secret } from '@kubernetes/client-node';
export declare const SecretsDrawer: ({ secret, expanded, }: {
    secret: V1Secret;
    expanded?: boolean;
}) => import("react/jsx-runtime").JSX.Element;
