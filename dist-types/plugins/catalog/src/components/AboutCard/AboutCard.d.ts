import { InfoCardVariants } from '@backstage/core-components';
export declare function useCatalogSourceIconLinkProps(): {
    label: "View Source";
    disabled: boolean;
    icon: import("react/jsx-runtime").JSX.Element;
    href: string | undefined;
};
/**
 * Props for {@link EntityAboutCard}.
 *
 * @public
 */
export type AboutCardProps = {
    variant?: InfoCardVariants;
};
export interface InternalAboutCardProps extends AboutCardProps {
    subheader?: JSX.Element;
}
export declare function InternalAboutCard(props: InternalAboutCardProps): import("react/jsx-runtime").JSX.Element;
/**
 * Exported publicly via the EntityAboutCard
 *
 * NOTE: We generally do not accept pull requests to extend this class with more
 * props and customizability. If you need to tweak it, consider making a bespoke
 * card in your own repository instead, that is perfect for your own needs.
 */
export declare function AboutCard(props: AboutCardProps): import("react/jsx-runtime").JSX.Element;
