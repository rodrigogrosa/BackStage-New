import type { HeaderProps } from './types';
import { type NavigateOptions } from 'react-router-dom';
declare module 'react-aria-components' {
    interface RouterConfig {
        routerOptions: NavigateOptions;
    }
}
/**
 * A component that renders a toolbar.
 *
 * @public
 */
export declare const Header: (props: HeaderProps) => import("react/jsx-runtime").JSX.Element;
