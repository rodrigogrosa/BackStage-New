import { IconComponent } from '@backstage/core-plugin-api';
import { UnregisterEntityOptions } from './UnregisterEntity';
/** @public */
export type EntityContextMenuClassKey = 'button';
interface ExtraContextMenuItem {
    title: string;
    Icon: IconComponent;
    onClick: () => void;
}
interface EntityContextMenuProps {
    UNSTABLE_extraContextMenuItems?: ExtraContextMenuItem[];
    UNSTABLE_contextMenuOptions?: UnregisterEntityOptions;
    contextMenuItems?: React.JSX.Element[];
    onUnregisterEntity: () => void;
    onInspectEntity: () => void;
}
export declare function EntityContextMenu(props: EntityContextMenuProps): import("react/jsx-runtime").JSX.Element;
export {};
