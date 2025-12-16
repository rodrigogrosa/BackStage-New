import { ReactNode } from 'react';
import { Visit } from '../../api/VisitsApi';
/**
 * Type definition for the chip color function
 * @public
 */
export type GetChipColorFunction = (visit: Visit) => string;
/**
 * Type definition for the label function
 * @public
 */
export type GetLabelFunction = (visit: Visit) => string;
/**
 * Context value interface
 * @public
 */
export interface VisitDisplayContextValue {
    getChipColor: GetChipColorFunction;
    getLabel: GetLabelFunction;
}
/**
 * Props for the VisitDisplayProvider
 * @public
 */
export interface VisitDisplayProviderProps {
    children: ReactNode;
    getChipColor?: GetChipColorFunction;
    getLabel?: GetLabelFunction;
}
/**
 * Provider component for VisitDisplay customization
 * @public
 */
export declare const VisitDisplayProvider: ({ children, getChipColor, getLabel, }: VisitDisplayProviderProps) => import("react/jsx-runtime").JSX.Element;
/**
 * Hook to use the VisitDisplay context
 * @public
 */
export declare const useVisitDisplay: () => VisitDisplayContextValue;
