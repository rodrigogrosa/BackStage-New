import { Visit } from '../../api';
/** @public */
export type VisitedByTypeKind = 'recent' | 'top';
/** @public */
export type VisitedByTypeProps = {
    visits?: Array<Visit>;
    numVisitsOpen?: number;
    numVisitsTotal?: number;
    loading?: boolean;
    kind: VisitedByTypeKind;
};
/**
 * Display recently visited pages for the homepage
 * @public
 */
export declare const Content: ({ visits, numVisitsOpen, numVisitsTotal, loading, kind, }: VisitedByTypeProps) => import("react/jsx-runtime").JSX.Element;
