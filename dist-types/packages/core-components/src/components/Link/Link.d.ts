import { LinkProps as MaterialLinkProps } from '@material-ui/core/Link';
import { ElementType } from 'react';
import { LinkProps as RouterLinkProps } from 'react-router-dom';
export declare function isReactRouterBeta(): boolean;
/** @public */
export type LinkClassKey = 'visuallyHidden' | 'externalLink';
export declare const isExternalUri: (uri: string) => boolean;
export type LinkProps = Omit<MaterialLinkProps, 'to'> & Omit<RouterLinkProps, 'to'> & {
    to: string;
    component?: ElementType<any>;
    noTrack?: boolean;
    externalLinkIcon?: boolean;
};
/** @deprecated Remove once we no longer support React Router v6 beta */
export declare const useResolvedPath: (uri: LinkProps["to"]) => string;
/**
 * Thin wrapper on top of material-ui's Link component, which...
 * - Makes the Link use react-router
 * - Captures Link clicks as analytics events.
 */
export declare const Link: (props: LinkProps) => JSX.Element;
