import { Entity } from '@backstage/catalog-model';
/** @public */
export type UnregisterEntityDialogProps = {
    open: boolean;
    onConfirm: () => any;
    onClose: () => any;
    entity: Entity;
};
/** @public */
export declare const UnregisterEntityDialog: (props: UnregisterEntityDialogProps) => import("react/jsx-runtime").JSX.Element;
