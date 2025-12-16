import { IconComponent } from '@backstage/core-plugin-api';
import { ComponentProps } from 'react';
/**
 * @public
 * Props for the {@link @backstage/core-plugin-api#IconComponent} component.
 */
export type IconComponentProps = ComponentProps<IconComponent>;
/**
 * @public
 * Props for the {@link AppIcon} component.
 */
export type AppIconProps = IconComponentProps & {
    id: string;
    Fallback?: IconComponent;
};
/**
 * @public
 * A component that renders a system icon by its id.
 */
export declare function AppIcon(props: AppIconProps): import("react/jsx-runtime").JSX.Element;
/**
 * Broken Image Icon
 * @public
 */
export declare function BrokenImageIcon(props: IconComponentProps): import("react/jsx-runtime").JSX.Element;
/** @public */
export declare function CatalogIcon(props: IconComponentProps): import("react/jsx-runtime").JSX.Element;
/** @public */
export declare function ChatIcon(props: IconComponentProps): import("react/jsx-runtime").JSX.Element;
/** @public */
export declare function DashboardIcon(props: IconComponentProps): import("react/jsx-runtime").JSX.Element;
/** @public */
export declare function DocsIcon(props: IconComponentProps): import("react/jsx-runtime").JSX.Element;
/** @public */
export declare function EmailIcon(props: IconComponentProps): import("react/jsx-runtime").JSX.Element;
/** @public */
export declare function GitHubIcon(props: IconComponentProps): import("react/jsx-runtime").JSX.Element;
/** @public */
export declare function GroupIcon(props: IconComponentProps): import("react/jsx-runtime").JSX.Element;
/** @public */
export declare function HelpIcon(props: IconComponentProps): import("react/jsx-runtime").JSX.Element;
/** @public */
export declare function UserIcon(props: IconComponentProps): import("react/jsx-runtime").JSX.Element;
/** @public */
export declare function WarningIcon(props: IconComponentProps): import("react/jsx-runtime").JSX.Element;
/** @public */
export declare function StarIcon(props: IconComponentProps): import("react/jsx-runtime").JSX.Element;
/** @public */
export declare function UnstarredIcon(props: IconComponentProps): import("react/jsx-runtime").JSX.Element;
