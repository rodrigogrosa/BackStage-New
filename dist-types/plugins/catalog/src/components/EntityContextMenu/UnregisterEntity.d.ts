type VisibleType = 'visible' | 'hidden' | 'disable';
export type UnregisterEntityOptions = {
    disableUnregister: boolean | VisibleType;
};
interface UnregisterEntityProps {
    unregisterEntityOptions?: UnregisterEntityOptions;
    isUnregisterAllowed: boolean;
    onUnregisterEntity: () => void;
    onClose: () => void;
}
export declare const UnregisterEntity: import("react").ForwardRefExoticComponent<UnregisterEntityProps & import("react").RefAttributes<HTMLLIElement>>;
export {};
