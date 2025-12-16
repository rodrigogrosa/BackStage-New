import { LinkProps } from 'react-router-dom';
/**
 * Properties for {@link CreateButton}
 *
 * @public
 */
export type CreateButtonProps = {
    title: string;
} & Partial<Pick<LinkProps, 'to'>>;
/**
 * Responsive Button giving consistent UX for creation of different things
 *
 * @public
 */
export declare function CreateButton(props: CreateButtonProps): import("react/jsx-runtime").JSX.Element | null;
