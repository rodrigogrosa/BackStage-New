/** @public */
export interface FieldLabelProps extends Pick<React.HTMLAttributes<HTMLDivElement>, 'className'> {
    /**
     * The label of the text field
     */
    label?: string | null;
    /**
     * The secondary label of the text field
     */
    secondaryLabel?: string | null;
    /**
     * The description of the text field
     */
    description?: string | null;
    /**
     * The HTML for attribute of the text field
     */
    htmlFor?: string;
    /**
     * The id of the text field
     */
    id?: string;
}
