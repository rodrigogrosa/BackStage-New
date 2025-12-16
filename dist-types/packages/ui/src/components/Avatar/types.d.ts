/** @public */
export interface AvatarProps extends React.ComponentPropsWithoutRef<'div'> {
    /**
     * URL of the image to display
     */
    src: string;
    /**
     * Name of the person - used for generating initials and accessibility labels
     */
    name: string;
    /**
     * Size of the avatar
     * @defaultValue 'medium'
     */
    size?: 'x-small' | 'small' | 'medium' | 'large' | 'x-large';
    /**
     * Determines how the avatar is presented to assistive technologies.
     * - 'informative': Avatar is announced as "\{name\}" to screen readers
     * - 'decoration': Avatar is hidden from screen readers (use when name appears in adjacent text)
     * @defaultValue 'informative'
     */
    purpose?: 'decoration' | 'informative';
}
