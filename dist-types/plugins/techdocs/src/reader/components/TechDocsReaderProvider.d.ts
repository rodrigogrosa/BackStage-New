import { ComponentType, ReactNode } from 'react';
import { ReaderState } from './useReaderState';
export declare const useTechDocsReader: () => ReaderState;
/**
 * @public Render function for {@link TechDocsReaderProvider}
 */
export type TechDocsReaderProviderRenderFunction = (value: ReaderState) => JSX.Element;
/**
 * @public Props for {@link TechDocsReaderProvider}
 */
export type TechDocsReaderProviderProps = {
    children: TechDocsReaderProviderRenderFunction | ReactNode;
};
/**
 * Provides shared building process state to the reader page components.
 *
 * @public
 */
export declare const TechDocsReaderProvider: (props: TechDocsReaderProviderProps) => import("react/jsx-runtime").JSX.Element;
export declare const withTechDocsReaderProvider: <T extends {}>(Component: ComponentType<T>) => (props: T) => import("react/jsx-runtime").JSX.Element;
