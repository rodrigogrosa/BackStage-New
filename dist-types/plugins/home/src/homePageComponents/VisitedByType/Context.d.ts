import { Dispatch, SetStateAction } from 'react';
import { Visit } from '../../api/VisitsApi';
import { VisitedByTypeKind } from './Content';
export type ContextValueOnly<T = Visit> = {
    collapsed: boolean;
    numVisitsOpen: number;
    numVisitsTotal: number;
    visits: Array<T>;
    loading: boolean;
    kind: VisitedByTypeKind;
};
export type ContextValue<T = Visit> = ContextValueOnly<T> & {
    setCollapsed: Dispatch<SetStateAction<boolean>>;
    setNumVisitsOpen: Dispatch<SetStateAction<number>>;
    setNumVisitsTotal: Dispatch<SetStateAction<number>>;
    setVisits: Dispatch<SetStateAction<Array<T>>>;
    setLoading: Dispatch<SetStateAction<boolean>>;
    setKind: Dispatch<SetStateAction<VisitedByTypeKind>>;
    setContext: Dispatch<SetStateAction<ContextValueOnly<T>>>;
};
export declare const defaultContextValue: ContextValue;
export declare const Context: import("react").Context<ContextValue<Visit>>;
export declare const ContextProvider: ({ children }: {
    children: JSX.Element;
}) => import("react/jsx-runtime").JSX.Element;
export declare const useContext: () => ContextValue<Visit>;
export default Context;
