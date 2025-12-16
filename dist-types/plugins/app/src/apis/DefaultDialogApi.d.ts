import { DialogApiDialog } from '@backstage/frontend-plugin-api';
export type OnShowDialog = (options: {
    component: (props: {
        dialog: DialogApiDialog<any>;
    }) => React.JSX.Element;
    modal: boolean;
}) => DialogApiDialog<unknown>;
