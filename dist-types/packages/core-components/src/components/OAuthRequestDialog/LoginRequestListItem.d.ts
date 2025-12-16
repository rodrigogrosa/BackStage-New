import { PendingOAuthRequest } from '@backstage/core-plugin-api';
export type LoginRequestListItemClassKey = 'root';
type RowProps = {
    request: PendingOAuthRequest;
    busy: boolean;
    setBusy: (busy: boolean) => void;
};
declare const LoginRequestListItem: ({ request, busy, setBusy }: RowProps) => import("react/jsx-runtime").JSX.Element;
export default LoginRequestListItem;
